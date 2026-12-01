import sys


# Wrong: counts the pairs where an earlier rider has a slower pace than a later one.
# It forgets the start gaps: a later rider who is only a little faster may never
# catch up in D km, and the count comes out too big.
def sort_count(a):
    if len(a) <= 1:
        return a, 0
    mid = len(a) // 2
    left, x = sort_count(a[:mid])
    right, y = sort_count(a[mid:])
    merged, i, j, cross = [], 0, 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            cross += len(left) - i
            j += 1
    merged += left[i:] + right[j:]
    return merged, x + y + cross


data = sys.stdin.read().split()
n = int(data[0])
paces = [int(x) for x in data[3:3 + n]]
print(sort_count(paces)[1])
