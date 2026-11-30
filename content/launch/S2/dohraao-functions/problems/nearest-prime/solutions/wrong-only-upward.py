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


# Wrong: only walks up from n, so it never sees a closer prime below.
# For 8 it prints 11, but 7 is only 1 away.
def nearest_prime(n):
    candidate = n
    while not is_prime(candidate):
        candidate += 1
    return candidate


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(nearest_prime(int(data[1 + k]))) for k in range(t)))
