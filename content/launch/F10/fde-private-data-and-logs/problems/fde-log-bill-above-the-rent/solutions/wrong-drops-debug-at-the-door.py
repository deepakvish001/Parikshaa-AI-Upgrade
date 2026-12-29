import json
import zlib


class Keeper:
    def __init__(self, percent, slow_ms, bucket):
        self.percent, self.slow_ms, self.bucket = percent, slow_ms, bucket
        self.held = {}
        self.failed = set()

    def take(self, line):
        rid, level = line["id"], line["level"]
        if rid is None:
            return [] if level == "debug" else [line]
        over = line["event"] == "end"
        if rid in self.failed:
            if over:
                self.failed.discard(rid)
            return [line]
        group = self.held.setdefault(rid, [])
        if level != "debug" or over:
            group.append(line)
        if level == "error":
            del self.held[rid]
            if not over:
                self.failed.add(rid)
            return group
        if not over:
            return []
        del self.held[rid]
        warned = any(x["level"] == "warn" for x in group)
        if line["ms"] >= self.slow_ms or warned or self.bucket(rid) < self.percent:
            return [x for x in group if x["level"] != "debug"]
        return []

    def close(self):
        left = [x for group in self.held.values() for x in group]
        return sorted(left, key=lambda x: x["n"])


def bucket(rid):
    """0 to 99, the same number for the same ID on every machine."""
    return zlib.crc32(rid.encode()) % 100


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        keeper = Keeper(case["percent"], case["slow_ms"], bucket)
        written = []
        for line in case["lines"]:
            now = keeper.take(line)
            if now:
                written.append([line["n"], [x["n"] for x in now]])
        print(json.dumps({"written": written, "close": [x["n"] for x in keeper.close()]}, sort_keys=True))


main()
