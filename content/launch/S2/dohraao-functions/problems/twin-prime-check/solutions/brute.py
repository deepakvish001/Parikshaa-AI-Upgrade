import sys


# Brute force: a number is prime if it is at least 2 and no d from 2 to n - 1 divides it.
def is_prime(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join("YES" if is_prime(int(data[k])) and is_prime(int(data[k]) + 2) else "NO" for k in range(1, t + 1)))
