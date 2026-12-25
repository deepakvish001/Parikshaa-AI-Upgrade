import sys


def shortest_text(words):
    # words is a list of names. Return the shortest strip that shows them all.
    names = sorted(set(words))
    names = [a for a in names if not any(a != b and a in b for b in names)]
    n = len(names)
    add = [[""] * n for _ in range(n)]
    for a in range(n):
        for b in range(n):
            k = min(len(names[a]), len(names[b])) - 1
            while k and not names[a].endswith(names[b][:k]):
                k -= 1
            add[a][b] = names[b][k:]
    full = (1 << n) - 1
    dp = [[None] * n for _ in range(1 << n)]
    for i in range(n):
        dp[1 << i][i] = names[i]
    for mask in range(1, full):
        for last in range(n):
            text = dp[mask][last]
            if text is None:
                continue
            for nxt in range(n):
                if not mask >> nxt & 1:
                    cand = text + add[last][nxt]
                    row = dp[mask | 1 << nxt]
                    cur = row[nxt]
                    if cur is None or (len(cand), cand) < (len(cur), cur):
                        row[nxt] = cand  # viz: state
    return min((s for s in dp[full] if s is not None), key=lambda s: (len(s), s))


def main():
    data = sys.stdin.read().split()
    print(shortest_text(data[1:]))


main()
