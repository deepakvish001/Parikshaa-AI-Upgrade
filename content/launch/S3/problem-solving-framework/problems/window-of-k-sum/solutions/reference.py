import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))
    # The first window is added up once. Every next window drops a[i - k] and adds a[i].
    # best starts at the first window, not at 0: every sum can be negative.
    s = sum(a[:k])
    best = s
    start = 1                                                                  # viz: first
    for i in range(k, n):
        s += a[i] - a[i - k]                                                   # viz: slide
        if s > best:
            best = s
            start = i - k + 2
    out.append(f"{best} {start}")
    sys.stdout.write("\n".join(out) + "\n")


main()
