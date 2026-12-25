import sys
import heapq


def main():
    data = sys.stdin.read().split("\n")
    q = int(data[0])
    cows = {}
    heap = []
    out = []
    for line in data[1:q + 1]:
        p = line.split()
        op = p[0]
        v = [int(x) for x in p[1:]]
        ok = False
        if op == "add":
            key = (v[0], v[1])
            if key not in cows:
                cows[key] = v[2]
                heapq.heappush(heap, (-v[2], v[0], v[1]))
                ok = True
        elif op == "milk":
            key = (v[0], v[1])
            if key in cows:
                cows[key] = v[2]
                heapq.heappush(heap, (-v[2], v[0], v[1]))
                ok = True
        elif op == "move":
            old, new = (v[0], v[1]), (v[2], v[1])
            if old in cows and new not in cows:
                litres = cows.pop(old)
                cows[new] = litres
                heapq.heappush(heap, (-litres, v[2], v[1]))
                ok = True
        elif op == "gone":
            ok = cows.pop((v[0], v[1]), None) is not None
        elif op == "best":
            while heap and cows.get((heap[0][1], heap[0][2])) != -heap[0][0]:
                heapq.heappop(heap)
            out.append(f"{heap[0][1]} {heap[0][2]} {-heap[0][0]}" if heap else "NONE")
            continue
        else:
            size = 1 if v[:3] == v[3:] else 2
            out.append(f"{size} {size}")
            continue
        out.append("YES" if ok else "NO")
    print("\n".join(out))


main()
