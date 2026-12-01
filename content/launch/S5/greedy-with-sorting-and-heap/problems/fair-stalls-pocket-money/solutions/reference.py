import heapq
import sys


def most_stops(money, gains):
    # Walk past the stalls in order and stop at every one. If the money drops below 0,
    # undo the worst stop taken so far: the most negative amount. heapq is a min-heap,
    # so the most negative amount we took is on top.
    taken = []
    stops = 0
    for g in gains:
        money += g
        stops += 1  # viz: take
        if g < 0:
            heapq.heappush(taken, g)
        if money < 0:
            worst = heapq.heappop(taken)
            money -= worst
            stops -= 1  # viz: undo
    return stops


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, m = int(data[pos]), int(data[pos + 1])
        pos += 2
        gains = [int(x) for x in data[pos:pos + n]]
        pos += n
        out.append(str(most_stops(m, gains)))
    sys.stdout.write("\n".join(out) + "\n")


main()
