import sys
import heapq


def roof_outline(tents):
    # Sweep over the x positions where a roof starts or ends. Roofs that have started wait in a
    # max-heap by height; a roof that has ended is thrown away only when it reaches the top (lazy
    # deletion). The outline height at x is the top's height, or 0 if no roof is left.
    xs = sorted(set([l for l, r, h in tents] + [r for l, r, h in tents]))
    tents = sorted(tents)
    heap = []  # (-height, end)
    k = 0
    out = []
    prev = 0
    for x in xs:
        while k < len(tents) and tents[k][0] <= x:
            l, r, h = tents[k]
            heapq.heappush(heap, (-h, r))
            k += 1
        while heap and heap[0][1] <= x:
            heapq.heappop(heap)  # viz: drop
        cur = -heap[0][0] if heap else 0
        if cur != prev:
            out.append((x, cur))  # viz: point
            prev = cur
    return out


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    tents = [(int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])) for i in range(n)]
    out = roof_outline(tents)
    lines = [str(len(out))] + [f"{x} {h}" for x, h in out]
    print("\n".join(lines))


main()
