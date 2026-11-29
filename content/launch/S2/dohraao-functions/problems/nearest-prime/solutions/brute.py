import sys


def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True


# Brute force: look at every number from 2 to 2n + 2 and keep the prime with
# the smallest distance to n; on equal distance the smaller prime. Small n only.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n = int(data[1 + k])
    best = None
    for p in range(2, 2 * n + 3):
        if is_prime(p):
            if best is None or abs(p - n) < abs(best - n):
                best = p
    out.append(str(best))
print("\n".join(out))
