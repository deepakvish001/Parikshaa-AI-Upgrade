import heapq
import sys


def best_plan(dur, due):
    # Take the courses in order of deadline. Keep the chosen ones in a max-heap of lengths
    # (negated, because heapq is a min-heap). If the plan runs past a deadline, drop the longest course.
    # Returns (most courses, fewest total days for that many courses).
    order = sorted(range(len(dur)), key=lambda i: due[i])
    heap = []
    total = 0
    for i in order:
        d, e = dur[i], due[i]
        heapq.heappush(heap, -d)
        total += d  # viz: take
        if total > e:
            longest = -heapq.heappop(heap)
            total -= longest  # viz: drop
    return len(heap), total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        dur = [0] * n
        due = [0] * n
        for i in range(n):
            dur[i] = int(data[pos])
            due[i] = int(data[pos + 1])
            pos += 2
        count, days = best_plan(dur, due)
        out.append(f"{count} {days}")
    sys.stdout.write("\n".join(out) + "\n")


main()
