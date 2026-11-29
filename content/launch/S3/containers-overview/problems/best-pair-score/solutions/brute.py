import sys

# Plainly correct, O(n log n): sort every entry by score from high to low, and by name
# on equal scores; the first entry after sorting is the answer.
data = sys.stdin.read().split()
n = int(data[0])
rows = [(data[1 + 2 * i], int(data[2 + 2 * i])) for i in range(n)]
rows.sort(key=lambda r: (-r[1], r[0]))
print(rows[0][0], rows[0][1])
