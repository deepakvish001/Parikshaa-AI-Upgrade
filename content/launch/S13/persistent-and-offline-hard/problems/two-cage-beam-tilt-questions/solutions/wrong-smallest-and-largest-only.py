import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q, k = data[:3]
    w = data[3:3 + n]
    at = 3 + n
    out = []
    for _ in range(q):
        l, r, x = data[at:at + 3]
        at += 3
        keep = {abs(x)}
        for i in range(l - 1, r):
            new = {abs(t + d) for t in keep for d in (w[i], -w[i]) if abs(t + d) <= k}
            if not new:
                keep = new
                break
            keep = {min(new), max(new)}
        out.append(min(keep) if keep else -1)
    print("\n".join(map(str, out)))


main()
