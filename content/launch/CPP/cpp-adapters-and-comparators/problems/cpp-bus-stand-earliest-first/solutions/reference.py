import heapq
import sys


def main():
    data = sys.stdin.read().split()
    boards = [[], []]
    out = []
    i = 1
    for _ in range(int(data[0])):
        kind = data[i]
        heap = boards[int(data[i + 1]) - 1]
        i += 2
        if kind == "1":
            heapq.heappush(heap, int(data[i]))
            i += 1
        elif kind == "2":
            out.append(str(heapq.heappop(heap)) if heap else "-1")
        else:
            out.append(f"{heap[0] if heap else -1} {len(heap)}")
    print("\n".join(out))


main()
