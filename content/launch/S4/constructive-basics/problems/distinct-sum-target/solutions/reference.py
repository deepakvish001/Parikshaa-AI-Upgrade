import sys

CAP = 10**9


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    a = []
    i = add = extra = 0
    for c in range(1, t + 1):
        n, s = int(data[2 * c - 1]), int(data[2 * c])  # viz: case
        # The smallest total uses 1..n; the largest uses the n numbers just below the cap.
        low = n * (n + 1) // 2
        high = n * CAP - n * (n - 1) // 2
        if s < low or s > high:
            out.append("-1")  # viz: none
            continue
        # Start from 1..n and push the extra into the top tickets: ticket i may grow up to
        # CAP - (n - i), so the tickets stay different and in increasing order.
        a = list(range(1, n + 1))
        extra = s - low
        i = n
        while extra > 0:
            add = min(extra, CAP - (n - i) - a[i - 1])
            a[i - 1] += add
            extra -= add  # viz: raise
            i -= 1
        out.append(" ".join(map(str, a)))
    sys.stdout.write("\n".join(out) + "\n")


main()
