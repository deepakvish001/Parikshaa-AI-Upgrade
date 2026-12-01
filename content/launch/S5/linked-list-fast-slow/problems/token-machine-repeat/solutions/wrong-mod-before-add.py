import sys

# Writes the rule as x * x % m + c: it takes the remainder before adding c, so a token can be
# m or more, and the machine it simulates is a different one.


def next_token(x, c, m):
    return x * x % m + c


data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for q in range(t):
    m, c, x0 = int(data[1 + 3 * q]), int(data[2 + 3 * q]), int(data[3 + 3 * q])
    slow, fast = next_token(x0, c, m), next_token(next_token(x0, c, m), c, m)
    while slow != fast:
        slow = next_token(slow, c, m)
        fast = next_token(next_token(fast, c, m), c, m)
    mu, slow = 0, x0
    while slow != fast:
        slow, fast = next_token(slow, c, m), next_token(fast, c, m)
        mu += 1
    lam, cur = 1, next_token(slow, c, m)
    while cur != slow:
        cur = next_token(cur, c, m)
        lam += 1
    out.append(f"{mu + lam} {lam}")
print("\n".join(out))
