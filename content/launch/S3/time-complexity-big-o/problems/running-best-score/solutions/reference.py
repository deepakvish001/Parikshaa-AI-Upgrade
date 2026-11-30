import sys

a = []
out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a.extend(map(int, data[1:1 + n]))
    # Start from the first score, never from 0: every score can be negative.
    best = a[0]                        # viz: first
    for i in range(n):
        x = a[i]
        if x > best:
            best = x                   # viz: better
        out.append(best)               # viz: record
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
