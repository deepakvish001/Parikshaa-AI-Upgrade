import sys
import heapq


def shortest_shows(shows, times):
    # Answer the visitors in order of arrival time. Shows that have started wait in a min-heap keyed by
    # length; a show that has already ended is thrown away only when it reaches the top (lazy deletion).
    order = sorted(range(len(times)), key=lambda j: times[j])
    shows = sorted(shows)
    ans = [-1] * len(times)
    heap = []
    k = 0
    for j in order:
        t = times[j]
        while k < len(shows) and shows[k][0] <= t:
            l, r = shows[k]
            heapq.heappush(heap, (r - l + 1, r))  # viz: push
            k += 1
        while heap and heap[0][1] < t:
            heapq.heappop(heap)  # viz: drop
        ans[j] = heap[0][0] if heap else -1  # viz: answer
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    shows = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    times = [int(v) for v in data[2 + 2 * n:2 + 2 * n + q]]
    print("\n".join(map(str, shortest_shows(shows, times))))


main()
