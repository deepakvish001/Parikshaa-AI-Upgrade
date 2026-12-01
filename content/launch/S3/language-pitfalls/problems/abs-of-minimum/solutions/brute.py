import sys

# Plainly correct, straight from the definition: reading i is the answer if no reading is
# further from 0, and no EARLIER reading is equally far. Distances are compared as x * x,
# which Python computes exactly.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
for i in range(n):
    ok = True
    for j in range(n):
        if a[j] * a[j] > a[i] * a[i] or (j < i and a[j] * a[j] == a[i] * a[i]):
            ok = False
            break
    if ok:
        print(i + 1, a[i], a[i] if a[i] >= 0 else -a[i])
        break
