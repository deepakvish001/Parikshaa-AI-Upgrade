import sys

# Check every piece s[i..j]; count the ones that read the same both ways.
data = sys.stdin.read().split()
n, s = int(data[0]), data[1]
total = 0
for i in range(n):
    for j in range(i, n):
        piece = s[i:j + 1]
        if piece == piece[::-1]:
            total += 1
print(total)
