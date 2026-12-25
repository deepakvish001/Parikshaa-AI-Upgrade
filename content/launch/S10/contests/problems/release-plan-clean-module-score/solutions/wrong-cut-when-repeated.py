import sys


def best_score(n, k, p, a):
    # Return the largest score.
    total, inside = 0, []
    for v in a:
        if v in inside or len(inside) == k:
            total += len(inside) - p
            inside = []
        inside.append(v)
    return total + len(inside) - p
    size = 1
    while size <= n:
        size *= 2
    low = -(1 << 62)
    top = [low] * (2 * size)
    add = [0] * (2 * size)

    def pull(v):
        v >>= 1
        while v:
            x = top[2 * v]
            y = top[2 * v + 1]
            top[v] = (x if x > y else y) + add[v]
            v >>= 1

    def update(left, right, delta):
        if left >= right:
            return
        left += size
        right += size
        first, final = left, right - 1
        while left < right:
            if left & 1:
                top[left] += delta
                add[left] += delta
                left += 1
            if right & 1:
                right -= 1
                top[right] += delta
                add[right] += delta
            left >>= 1
            right >>= 1
        pull(first)
        pull(final)

    def query(left, right):
        left += size
        right += size
        x, y = left, right - 1
        head = tail = low
        while x:
            if left < right:
                if left & 1:
                    if top[left] > head:
                        head = top[left]
                    left += 1
                if right & 1:
                    right -= 1
                    if top[right] > tail:
                        tail = top[right]
                left >>= 1
                right >>= 1
            x >>= 1
            y >>= 1
            head += add[x]
            tail += add[y]
        return head if head > tail else tail

    top[size] = 0
    pull(size)
    last = {}
    before = {}
    score = 0
    for i in range(1, n + 1):
        v = a[i - 1]
        r = last.get(v, 0)
        q = before.get(v, 0)
        update(r, i, 1)
        update(q, r, -1)
        before[v] = r
        last[v] = i
        score = query(max(0, i - k), i) - p  # viz: best
        top[size + i] = score
        pull(size + i)
    return score


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_score(data[0], data[1], data[2], data[3:]))


main()
