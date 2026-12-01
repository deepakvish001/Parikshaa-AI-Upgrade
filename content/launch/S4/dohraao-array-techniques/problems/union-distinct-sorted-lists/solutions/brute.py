import sys

# Plainly correct: put both lists one after the other, and count a value only if it does not
# appear anywhere before it. No use of the sorted order at all.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
c = [int(x) for x in data[2:2 + n + m]]
count = 0
for k in range(len(c)):
    seen = False
    for e in range(k):
        if c[e] == c[k]:
            seen = True
            break
    if not seen:
        count += 1
print(count)
