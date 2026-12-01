import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    d = [int(x) for x in data[2:2 + n]]
    # The first window is days 1..k (0-based 0..k-1). A total can reach 2 * 10^14.
    total = 0
    out = []
    for i in range(k):
        total += d[i]  # viz: build
    out.append(total)  # viz: first
    # Slide: day i comes in, day i - k leaves (0-based). The last window ends at i = n - 1.
    for i in range(k, n):
        total += d[i] - d[i - k]  # viz: slide
        out.append(total)
    # n - k + 1 totals on 1 line.
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
