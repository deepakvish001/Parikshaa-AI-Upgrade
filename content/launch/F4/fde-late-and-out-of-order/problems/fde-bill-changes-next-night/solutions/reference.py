import json


class Bills:
    def __init__(self):
        self.events = {}  # (day, truck) -> {minute: door}
        self.sent = {}  # (day, truck) -> (version, minutes billed so far)

    def night(self, locked, events):
        news = set()
        for e in events:
            key = (e["day"], e["truck"])
            self.events.setdefault(key, {})[e["minute"]] = e["door"]
            news.add(key)
        lines = []
        for key in sorted(news):
            total = self.minutes(self.events[key])
            version, billed = self.sent.get(key, (0, 0))
            line = {"day": key[0], "truck": key[1]}
            if key[0] <= locked:
                if total != billed:
                    lines.append({**line, "kind": "extra", "minutes": total - billed})
                    self.sent[key] = (version, total)
            elif version == 0 or total != billed:
                lines.append({**line, "kind": "total", "version": version + 1, "minutes": total})
                self.sent[key] = (version + 1, total)
        return lines

    def minutes(self, day):
        total, since = 0, None
        for minute, door in sorted(day.items()):
            if door == "open" and since is None:
                since = minute
            elif door == "shut" and since is not None:
                total += minute - since
                since = None
        if since is not None:
            total += 1440 - since
        return total


def main():
    for _ in range(int(input())):
        bills = Bills()
        nights = json.loads(input())["nights"]
        print(json.dumps([bills.night(n["locked"], n["events"]) for n in nights], sort_keys=True))


main()
