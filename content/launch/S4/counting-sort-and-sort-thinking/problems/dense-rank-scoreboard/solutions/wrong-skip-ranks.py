import sys

# Mistake: it gives the sports-table rank, 1 + how many TEAMS scored more, so after a tie it skips
# ranks (1 2 2 4). The board wants 1 + how many DIFFERENT scores are larger (1 2 2 3).
data = sys.stdin.buffer.read().split()
n = int(data[0])
s = [int(x) for x in data[1:1 + n]]
order = sorted(range(n), key=lambda j: -s[j])
ans = [0] * n
for t, i in enumerate(order):
    if t > 0 and s[i] == s[order[t - 1]]:
        ans[i] = ans[order[t - 1]]
    else:
        ans[i] = t + 1
print(" ".join(map(str, ans)))
