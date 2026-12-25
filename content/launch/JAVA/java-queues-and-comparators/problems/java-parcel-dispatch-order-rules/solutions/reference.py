import sys, heapq


def main():
    data = sys.stdin.read().split()
    heap = []
    i = 1
    out = []
    for _ in range(int(data[0])):
        op = data[i]
        i += 1
        if op == "add":
            pid, city, pr, w = data[i:i + 4]
            i += 4
            heapq.heappush(heap, (int(pr), city, int(w), int(pid)))
        else:
            out.append(str(heapq.heappop(heap)[3]) if heap else "-")
    out.append(" ".join(str(p[3]) for p in sorted(heap)) or "-")
    print("\n".join(out))


main()
