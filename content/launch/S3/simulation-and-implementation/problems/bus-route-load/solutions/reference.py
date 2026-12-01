import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, cap = int(data[0]), int(data[1])
    load = 0
    peak = 0
    d = u = board = left = 0
    waits = []
    pos = 2
    for i in range(n):
        d, u = int(data[pos]), int(data[pos + 1])
        pos += 2
        # Rule 1: people get off first, so their seats are free for the boarding step.
        load -= d                                                              # viz: off
        # Rule 2: board while there is a free seat; the rest wait for the next bus.
        board = min(u, cap - load)
        left = u - board
        load += board
        peak = max(peak, load)
        waits.append(left)                                                     # viz: board
    out.append(" ".join(map(str, waits)))
    out.append(str(peak))
    sys.stdout.write("\n".join(out) + "\n")


main()
