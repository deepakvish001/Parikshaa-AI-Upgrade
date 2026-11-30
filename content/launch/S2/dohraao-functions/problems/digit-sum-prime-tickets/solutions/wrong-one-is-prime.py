import sys


def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total


# Wrong: no "x < 2" check. For x = 1 the loop never runs, so 1 is called prime,
# and every ticket like 10, 100 or 10^18 (digit sum 1) is printed LUCKY.
def is_prime(x):
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d += 1
    return True


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    s = digit_sum(int(data[k]))
    out.append("LUCKY" if is_prime(s) else "PLAIN")
print("\n".join(out))
