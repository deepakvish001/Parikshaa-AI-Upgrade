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


# Wrong: starts the search at n + 1, so when n is already prime it skips n
# and prints the prime after it.
def next_prime(n):
    candidate = n + 1
    while not is_prime(candidate):
        candidate += 1
    return candidate


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    out.append(str(next_prime(int(data[1 + k]))))
print("\n".join(out))
