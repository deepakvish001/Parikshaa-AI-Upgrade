import sys


def is_prime(x):
    # Trial division by 2, 3 and then 6k - 1, 6k + 1 up to sqrt(x).
    if x < 2:
        return False
    if x % 2 == 0:
        return x == 2
    if x % 3 == 0:
        return x == 3
    d = 5
    while d * d <= x:
        if x % d == 0 or x % (d + 2) == 0:
            return False
        d += 6
    return True


data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(t):
    L, R = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    out.append(str(sum(1 for x in range(L, R + 1) if is_prime(x))))
print("\n".join(out))
