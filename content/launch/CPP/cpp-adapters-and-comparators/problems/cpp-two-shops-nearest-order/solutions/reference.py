import heapq
import sys


def main():
    data = sys.stdin.read().split()
    home = [int(data[0]), int(data[1])]
    heaps = [[], []]
    out = []
    i = 3
    for _ in range(int(data[2])):
        kind, s = data[i], int(data[i + 1]) - 1
        i += 2
        if kind == "1":
            x = int(data[i])
            i += 1
            heapq.heappush(heaps[s], (abs(x - home[s]), x))
        else:
            out.append(str(heapq.heappop(heaps[s])[1]) if heaps[s] else "-1000000")
    print("\n".join(out))


main()
