import sys
import heapq


def fix_order(p, s):
    # Return the pipe fixed at every message with p = 0 (0 if nothing leaks).
    now = [0] * 100001
    heap = []
    fixed = []
    for i in range(len(p)):
        if p[i] > 0:
            now[p[i]] = max(now[p[i]], s[i])
            heapq.heappush(heap, (-s[i], p[i]))  # viz: report
            continue
        while heap and now[heap[0][1]] != -heap[0][0]:
            heapq.heappop(heap)  # viz: old
        pipe = heapq.heappop(heap)[1] if heap else 0
        now[pipe] = 0
        fixed.append(pipe)  # viz: fix
    return fixed


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(*fix_order(data[1::2], data[2::2]))


main()
