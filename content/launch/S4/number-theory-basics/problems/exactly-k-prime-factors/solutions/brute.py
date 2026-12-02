import sys

# Plainly correct: for each question, factorize every x from 1 to n by trial division
# and count the x with exactly k distinct primes.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for j in range(q):
    n, k = int(data[1 + 2 * j]), int(data[2 + 2 * j])
    total = 0
    for x in range(1, n + 1):
        y, d, distinct = x, 2, 0
        while d * d <= y:
            if y % d == 0:
                distinct += 1
                while y % d == 0:
                    y //= d
            d += 1
        if y > 1:
            distinct += 1
        if distinct == k:
            total += 1
    out.append(total)
print("\n".join(map(str, out)))
