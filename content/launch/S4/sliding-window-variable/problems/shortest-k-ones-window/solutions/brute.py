import sys

# Plainly correct: list every stretch s[i..j] with exactly k lit lamps, then take the shortest,
# and among the shortest the smallest in dictionary order.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
s = data[2]
best = None
for i in range(n):
    ones = 0
    for j in range(i, n):
        ones += s[j] == "1"
        if ones > k:
            break
        if ones == k:
            piece = s[i:j + 1]
            if best is None or (len(piece), piece) < (len(best), best):
                best = piece
print(best if best is not None else "NONE")
