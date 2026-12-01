import heapq
import sys


def farthest_camp(h, ropes, energy):
    # Walk from camp 0. A climb of d metres needs one rope or d units of energy.
    # Put every climb on a rope for now. When there are more climbs than ropes,
    # the SMALLEST roped climb is paid with energy instead: it is the cheapest one to pay.
    roped = []  # min-heap of the climbs that currently use a rope
    for i in range(len(h) - 1):
        d = h[i + 1] - h[i]
        if d <= 0:
            continue  # going down or level is free
        heapq.heappush(roped, d)  # viz: push
        if len(roped) > ropes:
            small = heapq.heappop(roped)
            energy -= small  # viz: pay
            if energy < 0:
                return i  # viz: stuck
    return len(h) - 1


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k, e = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        h = [int(x) for x in data[pos:pos + n]]
        pos += n
        out.append(str(farthest_camp(h, k, e)))
    sys.stdout.write("\n".join(out) + "\n")


main()
