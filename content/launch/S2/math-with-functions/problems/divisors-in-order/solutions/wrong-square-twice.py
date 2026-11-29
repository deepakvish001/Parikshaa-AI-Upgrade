import sys


# Wrong: the second loop does not skip the square root. When n is a perfect
# square, i = sqrt(n) is printed by loop 1 and its partner n // i = i again by loop 2.
def divisors_line(n):
    parts = []
    i = 1
    while i * i <= n:
        if n % i == 0:
            parts.append(str(i))
        i += 1
    i -= 1
    while i >= 1:
        if n % i == 0:
            parts.append(str(n // i))
        i -= 1
    return " ".join(parts)


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(divisors_line(int(data[1 + k])) for k in range(t)))
