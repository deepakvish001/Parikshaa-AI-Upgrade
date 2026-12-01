import sys

# Plainly correct, straight from the definition: rank = 1 + how many different scores are larger.
data = sys.stdin.read().split()
n = int(data[0])
s = [int(x) for x in data[1:1 + n]]
distinct = set(s)
print(" ".join(str(1 + sum(1 for d in distinct if d > x)) for x in s))
