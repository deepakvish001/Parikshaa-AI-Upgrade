import sys

MOD = 998244353
data = sys.stdin.read().split()
v = [int(x) for x in data[1:]]
order = sorted(zip(v[::2], v[1::2]), key=lambda q: q[1])
ways = {0: 1}
answer = 0
for l, r in order:
    new = dict(ways)
    taken = 0
    for end, c in ways.items():
        if end < l:
            taken += c
        else:
            new[end] = (new[end] + c) % MOD
    new[r] = (new.get(r, 0) + taken) % MOD
    answer = (answer * 2 + taken) % MOD
    ways = new
print(answer)
