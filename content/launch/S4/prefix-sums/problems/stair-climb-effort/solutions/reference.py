import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    h = [0] + [int(x) for x in data[2:2 + n]]  # 1-based: h[1..n], h[0] is not used
    # Gap i lies between step i and step i + 1, for i = 1..n - 1.
    # pre[i] = effort of gaps 1..i, and pre[0] = 0. The last gap is n - 1, so pre has n boxes.
    pre = [0] * n
    for i in range(1, n):
        gap = abs(h[i + 1] - h[i])
        pre[i] = pre[i - 1] + gap  # viz: gap
    out = []
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        if l > r:
            l, r = r, l  # viz: swap
        # From step l to step r we cross gaps l, l + 1, ..., r - 1 (none when l = r).
        effort = pre[r - 1] - pre[l - 1]
        out.append(effort)  # viz: query
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
