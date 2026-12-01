import sys

# Tempting wrong greedy: sort cheapest first and fill bills of 3 from the cheap end, so the cheapest
# item of each bill is free. On 10 20 30 40 it bills 10 20 30 (10 free) and 40 alone: it pays 90,
# but billing 40 30 20 together (20 free) and 10 alone pays only 80.
data = sys.stdin.buffer.read().split()
n = int(data[0])
p = sorted(int(x) for x in data[1:1 + n])
pay = 0
for i in range(n):
    if i % 3 != 0 or i + 2 >= n:
        pay += p[i]
print(pay)
