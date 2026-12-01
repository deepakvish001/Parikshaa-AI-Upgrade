import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    c = [int(x) for x in data[1:1 + n]]
    c.sort(reverse=True)   # the biggest count first
    allowed = c[0]         # the most this kind may keep: below the last kept count
    removed = 0
    for i in range(n):
        keep = min(c[i], allowed)
        removed += c[i] - keep   # viz: keep
        allowed = max(0, keep - 1)
    sys.stdout.write(str(removed) + "\n")


main()
