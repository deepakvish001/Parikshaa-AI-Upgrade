import sys


# Wrong: forgets that 1 is not prime. For n = 1 the loop never runs, so it says True.
def is_prime(n):
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    out.append("YES" if is_prime(int(data[k])) else "NO")
print("\n".join(out))
