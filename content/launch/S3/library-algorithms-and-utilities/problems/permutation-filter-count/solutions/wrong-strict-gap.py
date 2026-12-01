import sys

# WRONG: reads "differ by at least d" as "differ by more than d". A pair whose gap is exactly
# d is thrown out, so rows that should pass are lost.


def next_perm(a):
    i = len(a) - 2
    while i >= 0 and a[i] >= a[i + 1]:
        i -= 1
    if i < 0:
        return False
    j = len(a) - 1
    while a[j] <= a[i]:
        j -= 1
    a[i], a[j] = a[j], a[i]
    a[i + 1:] = a[i + 1:][::-1]
    return True


data = sys.stdin.read().split()
n, d = int(data[0]), int(data[1])
a = sorted(int(x) for x in data[2:2 + n])
count = 0
best = None
while True:
    if all(abs(a[i] - a[i + 1]) > d for i in range(n - 1)):
        count += 1
        if best is None:
            best = a[:]
    if not next_perm(a):
        break
print(count)
print(" ".join(map(str, best)) if best else "NONE")
