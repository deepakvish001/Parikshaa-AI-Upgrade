import sys

# Brute force: n! straight from its meaning. Seat one friend in the first chair (n choices),
# then the rest in the remaining chairs: ways(n) = n * ways(n - 1), and ways(0) = 1 (the empty row).


def ways(n):
    if n == 0:
        return 1
    return n * ways(n - 1)


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(ways(int(data[k]))) for k in range(1, t + 1)))
