import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = sorted(int(x) for x in data[1:1 + 2 * n])   # viz: sort
    # Pair the i-th shortest job with the i-th longest: a[i] with a[2n - 1 - i].
    best = 0
    for i in range(n):
        s = a[i] + a[2 * n - 1 - i]   # viz: pair
        if s > best:
            best = s   # viz: better
    out.append(best)
    sys.stdout.write(f"{best}\n")


main()
