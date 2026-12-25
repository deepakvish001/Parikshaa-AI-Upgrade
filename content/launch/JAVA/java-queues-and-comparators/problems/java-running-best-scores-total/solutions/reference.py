import sys
import heapq


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    kept = []
    total = 0
    out = []
    for word in data[2:]:
        x = int(word)
        if len(kept) < k:
            heapq.heappush(kept, x)
            total += x
        elif x > kept[0]:
            total += x - heapq.heapreplace(kept, x)
        out.append(total)
    print("\n".join(map(str, out)))


main()
