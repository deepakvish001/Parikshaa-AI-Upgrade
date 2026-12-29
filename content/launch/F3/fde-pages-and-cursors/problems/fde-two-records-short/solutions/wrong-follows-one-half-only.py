import sys
import bisect
import json


class Museum:
    """The museum's side: it counts and it looks, but not for ever."""

    def __init__(self, open_, closed, copy):
        self.kinds = {no: "open" for no in open_}
        self.kinds.update({no: "closed" for no in closed})
        self.nos = sorted(self.kinds)
        missing = len(self.kinds) - len({row["no"] for row in copy})
        self.left = 50 * (missing + 1)

    def ask(self):
        self.left -= 1
        if self.left < 0:
            sys.exit("too many questions: the museum's server has stopped answering")

    def count(self, first, last):
        self.ask()
        return max(0, bisect.bisect_right(self.nos, last) - bisect.bisect_left(self.nos, first))

    def look(self, no):
        self.ask()
        return self.kinds.get(no, "unused")


def explain_gap(client, rows, top):
    ours = sorted({row["no"] for row in rows})
    found = {"lost": [], "closed": []}
    ranges = [(1, top, client.count(1, top))]
    while ranges:
        first, last, theirs = ranges.pop()
        mine = bisect.bisect_right(ours, last) - bisect.bisect_left(ours, first)
        if theirs == mine:
            continue
        if first == last:
            found["closed" if client.look(first) == "closed" else "lost"].append(first)
            continue
        middle = (first + last) // 2
        left = client.count(first, middle)
        mine_left = bisect.bisect_right(ours, middle) - bisect.bisect_left(ours, first)
        if left != mine_left:
            ranges.append((first, middle, left))
        else:
            ranges.append((middle + 1, last, theirs - left))
    return found


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        client = Museum(case["museum"], case["closed"], case["copy"])
        said = explain_gap(client, case["copy"], case["top"])
        print(json.dumps({"closed": sorted(said["closed"]), "lost": sorted(said["lost"])}, sort_keys=True))


main()
