import heapq
import sys


def strongest_squad(runs, fit, k):
    # Try every player as the LEAST fit member of the squad. Going from the fittest player down,
    # everyone seen so far is at least as fit, so the best squad is the (up to) k largest runs among them.
    # A min-heap of size k keeps those runs: its top is the weakest one, the first to leave.
    order = sorted(range(len(runs)), key=lambda i: -fit[i])
    heap = []
    total = 0
    best = 0
    for i in order:
        heapq.heappush(heap, runs[i])
        total += runs[i]
        if len(heap) > k:
            total -= heapq.heappop(heap)  # viz: drop
        best = max(best, total * fit[i])  # viz: score
    return best


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        runs = [0] * n
        fit = [0] * n
        for i in range(n):
            runs[i] = int(data[pos])
            fit[i] = int(data[pos + 1])
            pos += 2
        out.append(str(strongest_squad(runs, fit, k)))
    sys.stdout.write("\n".join(out) + "\n")


main()
