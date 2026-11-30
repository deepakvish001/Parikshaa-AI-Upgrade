# For every row, first collects all the numbers n, n - 1, ..., i in a list,
# then joins them with single spaces and prints the joined text.
import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    numbers = []
    k = n
    while k >= i:
        numbers.append(str(k))
        k -= 1
    print(" ".join(numbers))
