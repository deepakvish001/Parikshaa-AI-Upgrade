import sys

# Plainly correct: for every day i, add up a[0..i] again from scratch. The balance S + total must
# be at least 1, so S must be at least 1 - total. S must also be at least 1 itself.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
need = 1
for i in range(n):
    total = 0
    for j in range(i + 1):
        total += a[j]
    need = max(need, 1 - total)
print(need)
