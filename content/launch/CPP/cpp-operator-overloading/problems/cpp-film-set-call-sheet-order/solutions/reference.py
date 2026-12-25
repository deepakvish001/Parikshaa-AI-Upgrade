import sys


def show(key):
    y, m, d, c, t = key
    return f"{d} {m} {y} {-c} {t}"


def main():
    import heapq
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    alive = set()
    heap = []
    out = []
    for i in range(1, q + 1):
        p = lines[i].split()
        if p[0] == "first":
            while heap and heap[0] not in alive:
                heapq.heappop(heap)
            out.append(show(heap[0]) if heap else "none")
            continue
        key = (int(p[3]), int(p[2]), int(p[1]), -int(p[4]), p[5])
        if p[0] == "add":
            if key in alive:
                out.append("no")
            else:
                alive.add(key)
                heapq.heappush(heap, key)
                out.append("yes")
        elif key in alive:
            alive.remove(key)
            out.append("yes")
        else:
            out.append("no")
    out.append(str(len(alive)))
    out.extend(show(k) for k in sorted(alive))
    print("\n".join(out))


main()
