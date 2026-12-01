import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = []
    pos = 2
    for i in range(n):
        a.append([int(t) for t in data[pos:pos + m]])
        pos += m
    q = int(data[pos])
    requests = data[pos + 1:pos + 1 + q]
    # The same x always ends the walk in the same cell, so each different x walks only once.
    memo = {}
    out = []
    for tok in requests:
        x = int(tok)
        if x in memo:
            out.append(memo[x])
            continue
        r, c = 0, m - 1  # viz: start
        while r < n and c >= 0:
            v = a[r][c]
            if v == x:
                break
            if v > x:
                c -= 1  # viz: left
            else:
                r += 1  # viz: down
        if r < n and c >= 0:
            ans = f"{r + 1} {c + 1}"  # viz: found
        else:
            ans = "NOT FOUND"  # viz: missing
        memo[x] = ans
        out.append(ans)
    sys.stdout.write("\n".join(out) + "\n")


main()
