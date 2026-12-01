import heapq
import sys


def most_stamps(starts, ends):
    # Stall i gives its stamp on every day from starts[i] to ends[i]. One stamp per day.
    # Walk the days in order. On each day, of all open stalls not yet visited,
    # visit the one that closes first: it has the least time left.
    order = sorted(range(len(starts)), key=lambda i: starts[i])
    open_ends = []  # min-heap of the last days of the stalls that are open and not visited
    i = 0
    day = 0
    stamps = 0
    while i < len(order) or open_ends:
        if not open_ends and i < len(order) and day < starts[order[i]]:
            day = starts[order[i]]  # nothing is open: jump to the next opening day
        while i < len(order) and starts[order[i]] <= day:
            heapq.heappush(open_ends, ends[order[i]])
            i += 1
        while open_ends and open_ends[0] < day:
            gone = heapq.heappop(open_ends)  # viz: expire
        if open_ends:
            last = heapq.heappop(open_ends)
            stamps += 1  # viz: take
            day += 1
    return stamps


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        starts = [int(x) for x in data[pos:pos + 2 * n:2]]
        ends = [int(x) for x in data[pos + 1:pos + 2 * n:2]]
        pos += 2 * n
        out.append(str(most_stamps(starts, ends)))
    sys.stdout.write("\n".join(out) + "\n")


main()
