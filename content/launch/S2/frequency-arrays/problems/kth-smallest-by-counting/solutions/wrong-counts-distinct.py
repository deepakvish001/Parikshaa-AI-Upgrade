import sys


# Wrong: adds 1 for every full box instead of cnt[v], so it finds the k-th DIFFERENT value.
# Repeated weights are counted only once.
def kth_smallest_values(a, ks):
    top = max(a)
    cnt = [0] * (top + 1)
    for x in a:
        cnt[x] += 1
    vals = [v for v in range(top + 1) if cnt[v] > 0]
    answers = []
    for k in ks:
        seen = 0
        ans = -1
        for v in vals:
            seen += 1
            if seen >= k:
                ans = v
                break
        answers.append(ans)
    return answers


data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
ks = [int(x) for x in data[2 + n:2 + n + q]]
print("\n".join(map(str, kth_smallest_values(a, ks))))
