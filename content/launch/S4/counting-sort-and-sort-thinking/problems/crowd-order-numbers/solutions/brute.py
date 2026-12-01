import sys

# Plainly correct: count each code by scanning the whole list, then sort every slip by
# (-count, code). Equal slips end up next to each other.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
cnt = [sum(1 for y in a if y == x) for x in a]
order = sorted(range(n), key=lambda i: (-cnt[i], a[i]))
print(" ".join(str(a[i]) for i in order))
