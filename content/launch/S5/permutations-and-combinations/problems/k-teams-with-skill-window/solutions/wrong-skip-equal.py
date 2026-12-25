# Wrong: skips a player whose skill equals the previous one in this seat, so teams of
# different players with the same skills are counted once.
def go(a, start, need, total, low, high):
    if need == 0:
        return 1 if low <= total <= high else 0
    n = len(a)
    if n - start < need or total + sum(a[n - need:]) < low:
        return 0
    count = 0
    for i in range(start, n - need + 1):
        if i > start and a[i] == a[i - 1]:
            continue
        if total + sum(a[i:i + need]) > high:
            break
        count += go(a, i + 1, need - 1, total + a[i], low, high)
    return count


n, k, low, high = map(int, input().split())
a = sorted(map(int, input().split()))
print(go(a, 0, k, 0, low, high))
