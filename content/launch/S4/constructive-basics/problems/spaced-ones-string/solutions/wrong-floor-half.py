import sys

# Mistake: thinks at most n / 2 (rounded down) scooters fit, "1 scooter for every 2 slots". For
# odd n one more fits, because the row can start and end with a scooter: 10101 holds 3 in 5.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for c in range(1, t + 1):
    n, k = int(data[2 * c - 1]), int(data[2 * c])
    if k > n // 2:
        out.append("-1")
    else:
        out.append(("10" * k + "0" * n)[:n])
print("\n".join(out))
