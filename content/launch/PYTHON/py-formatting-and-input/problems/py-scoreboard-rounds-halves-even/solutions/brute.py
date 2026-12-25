import sys


def half_even(a, b):
    q = a // b
    r = a - q * b
    if 2 * r > b or (2 * r == b and q % 2 != 0):
        q += 1
    return q


data = list(map(int, sys.stdin.read().split()))
n = data[0]
scores = data[1:1 + n]
differ = 0
for k in range(1, n + 1):
    total = 0
    for i in range(k):
        total += scores[i]
    avg = half_even(total, k)
    print(avg, half_even(total, 10) * 10)
    if (2 * total + k) // (2 * k) != avg:
        differ += 1
print(differ)
