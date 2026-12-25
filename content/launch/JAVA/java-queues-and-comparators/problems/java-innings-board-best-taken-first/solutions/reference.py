import sys
import heapq


def main():
    lines = sys.stdin.read().split("\n")
    heap = []
    out = []
    for i in range(1, int(lines[0]) + 1):
        part = lines[i].split()
        if part[0] == "add":
            heapq.heappush(heap, (-int(part[2]), int(part[3]), part[1]))
        elif heap:
            out.append(heapq.heappop(heap)[2])
        else:
            out.append("none")
    if out:
        print("\n".join(out))


main()
