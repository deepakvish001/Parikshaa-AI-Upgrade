import sys


# Brute force: really build n! (Python ints have no limit) and count how many
# times we can cut a 0 off the end. Only for small n.
def trailing_zeros(n):
    f = 1
    for i in range(2, n + 1):
        f *= i
    count = 0
    while f % 10 == 0:
        f //= 10
        count += 1
    return count


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(trailing_zeros(int(data[1 + k]))) for k in range(t)))
