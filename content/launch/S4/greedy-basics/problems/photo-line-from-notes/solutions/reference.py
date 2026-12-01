import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:1 + 2 * n:2]]
    k = [int(x) for x in data[2:2 + 2 * n:2]]
    # tallest first; among equal heights, the smaller count first
    order = sorted(range(n), key=lambda p: (-h[p], k[p]))
    line = []   # ids (1-based), front to back
    for p in order:
        # everyone already in the line is at least as tall as p, so p stands after exactly k[p] of them
        line.insert(k[p], p + 1)   # viz: place
    sys.stdout.write(" ".join(map(str, line)) + "\n")


main()
