import sys
import heapq


def main():
    words = iter(sys.stdin.read().split())
    q = int(next(words))
    room = []
    out = []
    for _ in range(q):
        if next(words) == "arrive":
            name = next(words)
            danger = int(next(words))
            when = next(words)
            minute = -1 if when == "-" else int(when)
            heapq.heappush(room, (-danger, minute, name))
        elif room:
            out.append(heapq.heappop(room)[2])
        else:
            out.append("none")
    if out:
        print("\n".join(out))


main()
