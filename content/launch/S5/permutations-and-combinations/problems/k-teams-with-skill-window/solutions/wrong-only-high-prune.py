# Wrong (too slow): cuts only totals that are too high. When the window sits near the
# strongest teams it walks almost all C(n, k) teams.
def go(a, pre, start, need, total, low, high):
    if need == 0:
        return 1 if low <= total <= high else 0
    count = 0
    for i in range(start, len(a) - need + 1):
        if total + pre[i + need] - pre[i] > high:
            break
        count += go(a, pre, i + 1, need - 1, total + a[i], low, high)
    return count


n, k, low, high = map(int, input().split())
a = sorted(map(int, input().split()))
pre = [0]
for x in a:
    pre.append(pre[-1] + x)
print(go(a, pre, 0, k, 0, low, high))
