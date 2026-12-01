import sys

# Mistake: the right sort, but "every third item" is written as i % 3 == 0, so it frees the dearest
# item of each group (and even a lone item at the end), which the sale never gives free.
data = sys.stdin.buffer.read().split()
n = int(data[0])
p = sorted((int(x) for x in data[1:1 + n]), reverse=True)
pay = sum(p[i] for i in range(n) if i % 3 != 0)
print(pay)
