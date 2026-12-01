import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for tc in range(t):
        n, d = int(data[pos]), int(data[pos + 1])
        a = sorted(int(x) for x in data[pos + 2:pos + 2 + n])
        pos += 2 + n
        # Greedy on the sorted heights: a shelf starts at its smallest jar and takes every jar
        # up to start + d. Compare with the shelf's FIRST jar, not with the previous jar.
        shelves = 0
        start = 0
        for i in range(n):
            if shelves == 0 or a[i] - start > d:
                shelves += 1
                start = a[i]                                                   # viz: open
        out.append(str(shelves))                                               # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
