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


# Wrong: checks n and n + 1 instead of n and n + 2. One of two neighbours is even,
# so this says NO to every real twin pair and YES only to 2.
def is_twin_start(n):
    return is_prime(n) and is_prime(n + 1)


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join("YES" if is_twin_start(int(data[k])) else "NO" for k in range(1, t + 1)))
