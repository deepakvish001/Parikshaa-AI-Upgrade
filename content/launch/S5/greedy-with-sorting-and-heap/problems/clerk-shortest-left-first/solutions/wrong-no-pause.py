import heapq
import sys


def smallest_total(arrive, need):
    # Wrong: shortest request first, but never pauses. Once the clerk starts a request
    # he finishes it, even if a much shorter one arrives a minute later.
    order = sorted(range(len(arrive)), key=lambda i: arrive[i])
    waiting = []
    i = 0
    time = 0
    total = 0
    n = len(order)
    while i < n or waiting:
        if not waiting and time < arrive[order[i]]:
            time = arrive[order[i]]
        while i < n and arrive[order[i]] <= time:
            heapq.heappush(waiting, need[order[i]])
            i += 1
        time += heapq.heappop(waiting)
        total += time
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
