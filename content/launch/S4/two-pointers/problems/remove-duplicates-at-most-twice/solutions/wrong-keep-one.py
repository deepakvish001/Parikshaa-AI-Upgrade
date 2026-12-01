import sys

# Bug: compares with the last kept entry only, so it keeps each card number once instead of up to
# 2 times (the rule for plain duplicate removal, not for "at most 2").
data = sys.stdin.buffer.read().split()
n = int(data[0])
c = [int(x) for x in data[1:1 + n]]
w = 0
for i in range(n):
    if w < 1 or c[i] != c[w - 1]:
        c[w] = c[i]
        w += 1
sys.stdout.write(str(w) + "\n" + " ".join(map(str, c[:w])) + "\n")
