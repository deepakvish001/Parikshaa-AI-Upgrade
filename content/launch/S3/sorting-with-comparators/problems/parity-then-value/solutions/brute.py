import sys

# Plainly correct: collect the even and the odd numbers in 2 lists, then fill the answer by
# selection: the smallest even left, again and again, then the largest odd left. O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
nums = [int(t) for t in data[1:1 + n]]
evens = [x for x in nums if x % 2 == 0]
odds = [x for x in nums if x % 2 != 0]
res = []
while evens:
    m = min(evens)
    evens.remove(m)
    res.append(m)
while odds:
    m = max(odds)
    odds.remove(m)
    res.append(m)
print(" ".join(map(str, res)))
