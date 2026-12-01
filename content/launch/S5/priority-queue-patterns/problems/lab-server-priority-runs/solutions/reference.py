import heapq
import sys


def run_order(a, d, p):
    n = len(a)
    # Jobs in order of arrival (ties by id), so we can let them in one by one as time passes.
    order = sorted(range(n), key=lambda x: (a[x], x))
    # The waiting room: a min-heap of (-priority, arrival, id). The top is the job to run next:
    # highest priority, then earliest arrival, then smallest id.
    heap = []
    t = 0
    ptr = 0
    wait = 0
    done = []
    while len(done) < n:
        if not heap and a[order[ptr]] > t:
            # Nobody is waiting: the server sits idle until the next job arrives.
            t = a[order[ptr]]  # viz: idle
        while ptr < n and a[order[ptr]] <= t:
            j = order[ptr]
            heapq.heappush(heap, (-p[j], a[j], j))  # viz: join
            ptr += 1
        negp, arr, i = heapq.heappop(heap)
        wait += t - a[i]
        t += d[i]  # viz: run
        done.append(i + 1)
    return done, wait


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + 3 * n:3]]
    d = [int(x) for x in data[2:2 + 3 * n:3]]
    p = [int(x) for x in data[3:3 + 3 * n:3]]
    done, wait = run_order(a, d, p)
    sys.stdout.write(" ".join(map(str, done)) + "\n" + str(wait) + "\n")


main()
