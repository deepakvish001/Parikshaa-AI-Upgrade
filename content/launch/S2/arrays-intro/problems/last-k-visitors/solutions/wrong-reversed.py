import sys


# Wrong: walks backward from the last box, so it finds the right k visitors
# but prints them newest first, not in the order they came in.
def last_k(a, k):
    n = len(a)
    r = []
    for i in range(n - 1, n - k - 1, -1):
        r.append(a[i])
    return r


data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
print(" ".join(map(str, last_k(a, k))))
