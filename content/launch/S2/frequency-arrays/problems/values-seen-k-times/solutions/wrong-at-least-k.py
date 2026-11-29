import sys


# Wrong: tests cnt[v] >= k instead of cnt[v] == k, so a value seen MORE than k times is printed too.
def values_seen_k(a, k):
    top = max(a)
    cnt = [0] * (top + 1)
    for x in a:
        cnt[x] += 1
    found = []
    for v in range(top + 1):
        if cnt[v] >= k:
            found.append(v)
    return found


data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
found = values_seen_k(a, k)
print(" ".join(map(str, found)) if found else "NONE")
