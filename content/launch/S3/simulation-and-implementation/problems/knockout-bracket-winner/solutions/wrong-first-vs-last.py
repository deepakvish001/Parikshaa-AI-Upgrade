import sys

# Bug: from round 2 on, the winners are paired like a seeded draw, first against
# last, second against second-last. The statement pairs them in order: 1st with
# 2nd, 3rd with 4th. Round 1 is right, so the k = 1 tests still pass.
data = sys.stdin.buffer.read().split()
k = int(data[0])
n = 1 << k
s = [0] + [int(x) for x in data[1:1 + n]]
alive = list(range(1, n + 1))
rounds = []
first = True
while len(alive) > 1:
    m = len(alive)
    if first:
        pairs = [(alive[i], alive[i + 1]) for i in range(0, m, 2)]
        first = False
    else:
        pairs = [(alive[i], alive[m - 1 - i]) for i in range(m // 2)]
    nxt = []
    for a, b in pairs:
        if s[a] > s[b] or (s[a] == s[b] and a > b):
            w, l = a, b
        else:
            w, l = b, a
        s[w] -= s[l] // 2
        nxt.append(w)
    alive = nxt
    rounds.append(" ".join(map(str, alive)))
out = [f"{alive[0]} {s[alive[0]]}"] + rounds
sys.stdout.write("\n".join(out) + "\n")
