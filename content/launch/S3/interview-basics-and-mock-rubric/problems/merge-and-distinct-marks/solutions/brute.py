import sys

# Plainly correct: put both lists together and sort; the distinct line is the sorted set.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
m = int(data[1 + n])
b = [int(x) for x in data[2 + n:2 + n + m]]
both = sorted(a + b)
print(" ".join(map(str, both)))
print(" ".join(map(str, sorted(set(both)))))
