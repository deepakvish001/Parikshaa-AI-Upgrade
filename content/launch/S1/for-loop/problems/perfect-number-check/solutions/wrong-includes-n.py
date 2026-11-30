import sys

n = int(sys.stdin.read().split()[0])
total = 0
i = 1
while i * i <= n:
    if n % i == 0:
        total += i
        if i != n // i:
            total += n // i
    i += 1
# forgets to take n itself out of the sum
print("PERFECT" if total == n else "NOT PERFECT")
