import heapq
import sys


def smallest_total(arrive, need):
    # Request i arrives at minute arrive[i] and needs need[i] minutes of work.
    # The clerk may pause a request at any moment and switch to another one.
    # Rule: always work on the waiting request with the least work LEFT.
    order = sorted(range(len(arrive)), key=lambda i: arrive[i])
    left = []  # min-heap of the minutes of work left, one per waiting request
    i = 0
    time = 0
    total = 0
    n = len(order)
    while i < n or left:
        if not left and time < arrive[order[i]]:
            time = arrive[order[i]]  # nobody is waiting: jump to the next arrival
        while i < n and arrive[order[i]] <= time:
            heapq.heappush(left, need[order[i]])
            i += 1
        rem = heapq.heappop(left)
        nxt = arrive[order[i]] if i < n else None
        if nxt is None or time + rem <= nxt:
            time += rem
            total += time  # viz: finish
        else:
            rem -= nxt - time
            time = nxt
            heapq.heappush(left, rem)  # viz: pause
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        arrive = [int(x) for x in data[pos:pos + 2 * n:2]]
        need = [int(x) for x in data[pos + 1:pos + 2 * n:2]]
        pos += 2 * n
        out.append(str(smallest_total(arrive, need)))
    sys.stdout.write("\n".join(out) + "\n")


main()
