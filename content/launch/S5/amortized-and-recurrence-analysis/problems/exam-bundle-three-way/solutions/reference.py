import sys

sys.setrecursionlimit(10000)

# memo[n] = work(n). It is shared by all queries: work(n) never changes.
# Only numbers of the form n // (2^i · 3^j) are ever asked for, so the memo stays small.
memo = {0: 0}


def work(n):
    # A bundle of n sheets: n minutes of its own, then the three smaller bundles.
    if n in memo:
        return memo[n]
    res = n + work(n // 2) + work(n // 3) + work(n // 6)
    memo[n] = res  # viz: save
    return res


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        n = int(data[1 + q])
        ans = work(n)  # viz: answer
        out.append(str(ans))
    sys.stdout.write("\n".join(out) + "\n")


main()
