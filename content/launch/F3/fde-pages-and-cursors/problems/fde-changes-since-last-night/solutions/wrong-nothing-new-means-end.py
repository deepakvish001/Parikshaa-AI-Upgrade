import sys
import bisect
import json


class MuseumServer:
    """The server's side: what was updated at `since` or later, a few objects a call."""

    def __init__(self, size, objects):
        self.size, self.calls = size, 0
        self.objects = sorted(objects, key=lambda o: (o["updated_at"], o["no"]))
        self.times = [o["updated_at"] for o in self.objects]

    def changed(self, since, skip):
        self.calls += 1
        if self.calls > 3000:
            sys.exit("more than 3000 calls: does your loop end?")
        if not 0 <= skip <= 50:
            sys.exit("the server refuses skip=%r: it must be 0 to 50" % (skip,))
        start = bisect.bisect_left(self.times, since) + skip
        return self.objects[start:start + self.size]


def pull_changes(client, mark):
    since, skip = mark["time"], 0
    changed, new = [], {"time": mark["time"], "nos": list(mark["nos"])}
    known = set(mark["nos"])
    while True:
        rows = client.changed(since, skip)
        rows = [row for row in rows if (row["no"], row["updated_at"]) not in known]
        if not rows:
            return changed, new
        for row in rows:
            no, at = row["no"], row["updated_at"]
            since = at
            known.add((no, at))
            if at == mark["time"] and no in mark["nos"]:
                continue
            if at != new["time"]:
                new = {"time": at, "nos": []}
            new["nos"].append(no)
            changed.append(no)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        client = MuseumServer(case["size"], case["objects"])
        changed, new = pull_changes(client, case["mark"])
        said = {"changed": changed, "mark": {"time": new["time"], "nos": sorted(new["nos"])}}
        print(json.dumps(said, sort_keys=True))


main()
