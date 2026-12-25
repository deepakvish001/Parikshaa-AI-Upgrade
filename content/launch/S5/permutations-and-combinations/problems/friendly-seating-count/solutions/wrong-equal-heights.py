# Wrong: treats friends of the same height as the same person, trying each height only
# once per seat (the habit from listing distinct permutations).
def go(h, d, used, last, placed):
    if placed == len(h):
        return 1
    total, tried = 0, set()
    for i in range(len(h)):
        if used[i] or h[i] in tried or (last != -1 and abs(h[i] - h[last]) > d):
            continue
        tried.add(h[i])
        used[i] = True
        total += go(h, d, used, i, placed + 1)
        used[i] = False
    return total


n, d = map(int, input().split())
h = list(map(int, input().split()))
ans = go(h, d, [False] * n, -1, 0)
print(ans)
