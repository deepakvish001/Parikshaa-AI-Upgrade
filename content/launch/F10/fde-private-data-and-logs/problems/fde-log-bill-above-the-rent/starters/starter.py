import json
import zlib


class Keeper:
    def __init__(self, percent, slow_ms, bucket):
        pass
    def take(self, line):
        # TODO: the lines to write now
        return [line]
    def close(self):
        # TODO: what is still held
        return []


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
