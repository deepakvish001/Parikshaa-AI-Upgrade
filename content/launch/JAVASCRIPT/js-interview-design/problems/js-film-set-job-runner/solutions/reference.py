import sys
from collections import deque


def main():
    rows = sys.stdin.read().split("\n")
    limit, q = map(int, rows[0].split())
    waiting = deque()
    running = []
    out = []
    for row in rows[1:q + 1]:
        parts = row.split()
        ended = []
        begun = []

        def failure(shot):
            if shot["made"] < shot["tries"]:
                waiting.append(shot)
            else:
                ended.append((shot["name"], "lost:%s:%d" % (shot["name"], shot["made"])))

        if parts[0] == "add":
            waiting.append({"name": parts[1], "tries": int(parts[2]), "boom": int(parts[3]), "made": 0})
        elif running:
            shot = running.pop(int(parts[1]) % len(running))
            if parts[0] == "ok":
                ended.append((shot["name"], "done:%s:%d" % (shot["name"], shot["made"])))
            else:
                failure(shot)
        while waiting and len(running) < limit:
            shot = waiting.popleft()
            shot["made"] += 1
            begun.append("go:%s:%d" % (shot["name"], shot["made"]))
            if shot["made"] <= shot["boom"]:
                failure(shot)
            else:
                running.append(shot)
        words = [w for _, w in sorted(ended)] + begun
        out.append(" ".join(words) if words else "-")
    print("\n".join(out))


main()
