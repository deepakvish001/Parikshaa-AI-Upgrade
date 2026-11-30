import sys

n = int(sys.stdin.read().split()[0])
total = 0
for i in range(1, n + 1):
    for j in range(i + 1, n + 1):
        while j != 0:            # Euclid runs on i and j themselves, with no copies
            r = i % j
            i = j
            j = r
        total += i               # i is now the gcd, and the next j is paired with this changed i
print(total)
