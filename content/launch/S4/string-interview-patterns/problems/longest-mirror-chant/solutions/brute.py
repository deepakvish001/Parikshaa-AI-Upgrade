import sys

# Try every piece s[i..j]; keep the longest mirror piece, the first one found on a tie.
data = sys.stdin.read().split()
n, s = int(data[0]), data[1]
best = s[0]
for i in range(n):
    for j in range(i, n):
        piece = s[i:j + 1]
        if piece == piece[::-1] and len(piece) > len(best):
            best = piece
print(len(best))
print(best)
