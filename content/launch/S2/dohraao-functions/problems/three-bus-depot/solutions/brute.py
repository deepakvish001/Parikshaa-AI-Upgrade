import sys

# Brute force, the school way: break each gap into prime factors by trial division,
# and multiply every prime with the highest power it has in any of the three gaps.


def factor(n):
    powers = {}
    d = 2
    while d * d <= n:
        while n % d == 0:
            powers[d] = powers.get(d, 0) + 1
            n //= d
        d += 1
    if n > 1:
        powers[n] = powers.get(n, 0) + 1
    return powers


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    best = {}
    for x in data[1 + 3 * k: 4 + 3 * k]:
        for p, e in factor(int(x)).items():
            best[p] = max(best.get(p, 0), e)
    answer = 1
    for p, e in best.items():
        answer *= p ** e
    out.append(str(answer))
print("\n".join(out))
