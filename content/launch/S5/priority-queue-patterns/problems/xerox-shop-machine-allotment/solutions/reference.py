import heapq
import sys


def run_shop(m, arrive, dur):
    # Jobs go in order of arrival minute, and on a tie in order of job number.
    # free: a min-heap of the numbers of free machines.
    # busy: a min-heap of (minute the machine becomes free, machine number).
    # Returns (total waiting minutes, minute the last job ends, machine with the most jobs).
    n = len(arrive)
    order = sorted(range(n), key=lambda j: (arrive[j], j))
    free = list(range(1, m + 1))
    busy = []
    jobs_done = [0] * (m + 1)
    total_wait = 0
    last_end = 0
    for job in order:
        s = arrive[job]
        d = dur[job]
        while busy and busy[0][0] <= s:
            end, mid = heapq.heappop(busy)
            heapq.heappush(free, mid)
        if free:
            mid = heapq.heappop(free)
            start = s  # viz: free
        else:
            end, mid = heapq.heappop(busy)
            start = end  # viz: wait
        total_wait += start - s
        heapq.heappush(busy, (start + d, mid))
        jobs_done[mid] += 1
        last_end = max(last_end, start + d)
    busiest = 1
    for mid in range(2, m + 1):
        if jobs_done[mid] > jobs_done[busiest]:
            busiest = mid
    return total_wait, last_end, busiest


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, m = int(data[pos]), int(data[pos + 1])
        pos += 2
        arrive = [0] * n
        dur = [0] * n
        for j in range(n):
            arrive[j] = int(data[pos])
            dur[j] = int(data[pos + 1])
            pos += 2
        w, e, b = run_shop(m, arrive, dur)
        out.append(f"{w} {e} {b}")
    sys.stdout.write("\n".join(out) + "\n")


main()
