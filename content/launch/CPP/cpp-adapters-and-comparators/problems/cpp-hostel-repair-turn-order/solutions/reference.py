import heapq
import sys


def main():
    data = sys.stdin.read().split()
    heap = []
    out = []
    number = 0
    i = 1
    for _ in range(int(data[0])):
        if data[i] == "1":
            number += 1
            heapq.heappush(heap, (-int(data[i + 1]), int(data[i + 2]), number))
            i += 3
        else:
            out.append(str(heapq.heappop(heap)[2]) if heap else "-1")
            i += 1
    print("\n".join(out))


main()
