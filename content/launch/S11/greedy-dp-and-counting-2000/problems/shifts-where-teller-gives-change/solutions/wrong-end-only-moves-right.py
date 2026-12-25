import sys


def good_shifts(a):
    # a[i] is the note of customer i. Return the number of good shifts.
    n = len(a)
    size = 1
    while size < n:
        size *= 2
    far = 10**9
    top = [-far] * (2 * size)
    low = [far] * (2 * size)
    worst = [far] * (2 * size)
    A = [0]
    B = [0]
    for i, note in enumerate(a):
        A.append(A[-1] + (1 if note == 50 else -1))
        B.append(B[-1] + (1 if note == 200 else -1 if note == 100 else 0))
        top[size + i] = B[-1]
        low[size + i] = A[-1]
        worst[size + i] = A[-1] - 2 * B[-1]
    for p in range(size - 1, 0, -1):
        x = 2 * p
        y = x + 1
        top[p] = max(top[x], top[y])
        low[p] = min(low[x], low[y])
        worst[p] = min(worst[x], worst[y], low[y] - 2 * top[x])
    good = 0
    end, f, h = 0, 0, 0
    for l in range(n):
        if end < l:
            end, f, h = l, 0, 0
        while end < n:
            note = a[end]
            if note == 50:
                f += 1
            elif note == 100 and f >= 1:
                f, h = f - 1, h + 1
            elif note == 200 and h >= 1 and f >= 1:
                f, h = f - 1, h - 1
            elif note == 200 and f >= 3:
                f -= 3
            else:
                break
            end += 1
        good += end - l
        if end > l:
            if a[l] == 50 and f > 0:
                f -= 1
            elif a[l] == 100 and h > 0:
                h -= 1
    return good
    for l in range(n):
        need = A[l] - 2 * B[l]
        high = B[l]
        p = size + l
        end = n
        while True:
            while not p & 1:
                p >>= 1
            if worst[p] >= need and low[p] - 2 * high >= need:
                if top[p] > high:
                    high = top[p]
                p += 1
                if not p & (p - 1):
                    break
                continue
            while p < size:
                p *= 2
                if worst[p] >= need and low[p] - 2 * high >= need:
                    if top[p] > high:
                        high = top[p]
                    p += 1
            end = min(n, p - size)
            break
        good += end - l  # viz: start
    return good


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(good_shifts(data[1:]))


main()
