import sys

# Plainly correct: count how many times each card number has been kept so far, and keep an entry
# only while its card has been kept fewer than 2 times. It does not even use the sorted order.
data = sys.stdin.read().split()
n = int(data[0])
kept = []
times = {}
for x in data[1:1 + n]:
    v = int(x)
    if times.get(v, 0) < 2:
        kept.append(v)
        times[v] = times.get(v, 0) + 1
print(len(kept))
print(" ".join(map(str, kept)))
