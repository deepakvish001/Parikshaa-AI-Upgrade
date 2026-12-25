import sys


def shelf_report(n, c, a, requests):
    # a[0..n-1] are the hours. Return a list of (parcels, returned), one for every request of type 2.
    size = 1
    while size < n:
        size *= 2
    # a block: shift, low, high, base, turn: end = clamp(x+shift, low, high), returned = base + max(0, x-turn)
    identity = (0, 0, c, 0, c)
    tree = [identity] * (2 * size)

    def leaf(v):
        low = min(c, max(0, v))
        high = max(0, min(c, c + v))
        base = max(0, v - c)
        return (v, low, high, base, c - (max(0, v) - base))

    def join(p, s):
        s1, l1, h1, b1, t1 = p
        s2, l2, h2, b2, t2 = s
        low = min(h2, max(l2, l1 + s2))
        high = min(h2, max(l2, h1 + s2))
        at0 = b1 + b2 + max(0, l1 - t2)
        atc = b1 + c - t1 + b2 + max(0, h1 - t2)
        return (s1 + s2, low, high, at0, c - (atc - at0))

    for i in range(n):
        tree[size + i] = leaf(a[i])  # viz: leaf
    for i in range(size - 1, 0, -1):
        tree[i] = join(tree[2 * i], tree[2 * i + 1])
    answers = []
    for request in requests:
        if request[0] == 1:
            i = size + request[1] - 1
            tree[i] = leaf(request[2])
            i //= 2
            while i:
                tree[i] = join(tree[2 * i], tree[2 * i + 1])
                i //= 2
            continue
        lo, hi, x = size + request[1] - 1, size + request[2], request[3]
        front, rear = [], []
        while lo < hi:
            if lo & 1:
                front.append(lo)
                lo += 1
            if hi & 1:
                hi -= 1
                rear.append(hi)
            lo //= 2
            hi //= 2
        back = 0
        for node in front + rear[::-1]:
            shift, low, high, base, turn = tree[node]
            back += base + (x - turn if x > turn else 0)
            x = min(high, max(low, x + shift))
        answers.append((x, back))
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, c, q = d[0], d[1], d[2]
    a = d[3:3 + n]
    at = 3 + n
    requests = []
    for _ in range(q):
        step = 3 if d[at] == 1 else 4
        requests.append(d[at:at + step])
        at += step
    for x, back in shelf_report(n, c, a, requests):
        print(x, back)


main()
