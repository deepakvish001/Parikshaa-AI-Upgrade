import heapq
import sys

NONE = -(10**18)  # "this choice does not exist": a value no real plan can reach


def best_points(a, k):
    # Pick exactly k days, no two next to each other, with the largest total.
    # Regret greedy: take the best day i. Its two neighbours become impossible, so join
    # i with them into one day worth left + right - val[i]. Taking that joined day later
    # means "undo i, take both neighbours instead": one more day, and the right total.
    n = len(a)
    val = list(a)
    left = [i - 1 for i in range(n)]  # neighbours in the list of days still in play
    right = [i + 1 for i in range(n)]
    alive = [True] * n
    heap = [(-a[i], i) for i in range(n)]
    heapq.heapify(heap)
    total = 0
    for _ in range(k):
        while not alive[heap[0][1]] or -heap[0][0] != val[heap[0][1]]:
            heapq.heappop(heap)  # an old entry: that day was joined or removed
        top, i = heapq.heappop(heap)
        total += val[i]  # viz: take
        l, r = left[i], right[i]
        lv = val[l] if l >= 0 else NONE
        rv = val[r] if r < n else NONE
        newval = lv + rv - val[i] if lv > NONE and rv > NONE else NONE  # viz: merge
        val[i] = newval
        if l >= 0:  # remove the left neighbour from the list
            alive[l] = False
            left[i] = left[l]
            if left[i] >= 0:
                right[left[i]] = i
        if r < n:  # remove the right neighbour from the list
            alive[r] = False
            right[i] = right[r]
            if right[i] < n:
                left[right[i]] = i
        if newval > NONE:
            heapq.heappush(heap, (-newval, i))
        else:
            alive[i] = False  # at the edge: undoing i cannot add a day, so drop it
            if left[i] >= 0:
                right[left[i]] = right[i]
            if right[i] < n:
                left[right[i]] = left[i]
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        a = [int(x) for x in data[pos:pos + n]]
        pos += n
        out.append(str(best_points(a, k)))
    sys.stdout.write("\n".join(out) + "\n")


main()
