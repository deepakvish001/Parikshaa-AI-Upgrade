import sys
import heapq


def main():
    lines = sys.stdin.read().split("\n")
    waiting = []
    called = []
    out = []
    number = 0
    for i in range(1, int(lines[0]) + 1):
        part = lines[i].split()
        if part[0] == "arrive":
            number += 1
            heapq.heappush(waiting, (-int(part[2]), number, part[1]))
            continue
        source = waiting if part[0] == "serve" else called
        if not source:
            out.append("none")
        elif part[0] == "serve":
            one = heapq.heappop(waiting)
            called.append(one)
            out.append(one[2])
        else:
            one = called.pop()
            heapq.heappush(waiting, one)
            out.append(one[2])
    if out:
        print("\n".join(out))


main()
