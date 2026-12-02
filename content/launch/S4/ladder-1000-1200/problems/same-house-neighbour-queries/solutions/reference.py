import sys


def main():
    data = sys.stdin.buffer.read().split()
    s = data[0].decode()
    n = len(s)
    q = int(data[1])
    # pre[i] = how many of the pairs (1, 2), (2, 3), ..., (i, i + 1) have the same letter.
    # The pair (i, i + 1) is filed under its left student i. pre[0] = 0.
    pre = [0] * n
    for i in range(1, n):
        same = 1 if s[i - 1] == s[i] else 0
        pre[i] = pre[i - 1] + same  # viz: build
    out = []
    pos = 2
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        # Pairs inside l..r have their left student in l..r - 1: pre[r - 1] - pre[l - 1].
        ans = pre[r - 1] - pre[l - 1]  # viz: query
        out.append(ans)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
