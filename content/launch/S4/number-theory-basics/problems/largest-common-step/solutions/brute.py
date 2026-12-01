import sys

# Any good d divides span = max - min, so the answer is span // k for some k = 1, 2, 3, ...
# Try those candidates from the largest down and check every remainder directly.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
span = max(a) - min(a)
if span == 0:
    print(-1)
else:
    k = 1
    while True:
        if span % k == 0:
            d = span // k
            r = a[0] % d
            if all(x % d == r for x in a):
                print(d)
                break
        k += 1
