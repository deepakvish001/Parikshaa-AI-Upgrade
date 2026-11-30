import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = []
    for i in range(n):
        v = int(data[1 + i])
        a.append(v)                                               # viz: read
    # Python ints never overflow, so sum() is safe even at 2 * 10^14.
    total = sum(a)                                                # viz: total
    # max() gives the largest value; list.index() gives its FIRST position (0-based).
    best = max(a)
    pos = a.index(best) + 1                                       # viz: best
    out.append(str(total))
    out.append(f"{best} {pos}")
    sys.stdout.write("\n".join(out) + "\n")


main()
