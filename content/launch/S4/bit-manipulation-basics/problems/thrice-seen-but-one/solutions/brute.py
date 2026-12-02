import sys

# Plainly correct: count how many slips carry each amount, then print the amount seen once.
data = sys.stdin.read().split()
n = int(data[0])
count = {}
for t in data[1:1 + n]:
    v = int(t)
    count[v] = count.get(v, 0) + 1
for v, c in count.items():
    if c == 1:
        print(v)
        break
