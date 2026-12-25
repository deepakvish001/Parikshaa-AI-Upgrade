import sys


data = [int(t) for t in sys.stdin.read().split()]
balance = [0] * (data[0] + 1)
for i in range(2, 2 + 3 * data[1], 3):
    a, b, x = data[i : i + 3]
    balance[a] += x
    balance[b] -= x
left = []
used = 0
for v in balance:
    if v == 0:
        continue
    if -v in left:
        left.remove(-v)
        used += 1
    else:
        left.append(v)
print(used + max(0, len(left) - 1))
