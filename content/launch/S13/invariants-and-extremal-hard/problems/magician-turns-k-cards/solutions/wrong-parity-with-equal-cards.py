import sys


def turns(a, b):
    # which parities (bit 0: even, bit 1: odd) of d have b[i] = a[(i + d) % n] for all i
    n = len(a)
    fail = [0] * n
    k = 0
    for i in range(1, n):
        while k and b[i] != b[k]:
            k = fail[k - 1]
        if b[i] == b[k]:
            k += 1
        fail[i] = k
    mask = k = 0
    for i in range(2 * n - 1):
        v = a[i % n]
        while k and (k == n or v != b[k]):
            k = fail[k - 1]
        if k < n and v == b[k]:
            k += 1
        if k == n:
            mask |= 1 << (i - n + 1) % 2
            if n == 1:
                break
    return mask


def parities(a, b):
    # which parities of swaps turn a into b (the cards are the same); both if two cards are equal
    n = len(a)
    # number equal cards from left to right, so that all cards are different
    left, right, names = {}, {}, []
    for v in b:
        right[v] = right.get(v, 0) + 1
        names.append((v, right[v]))
    place = {}
    for i, v in enumerate(a):
        left[v] = left.get(v, 0) + 1
        place[(v, left[v])] = i
    b = names
    seen = [False] * n
    odd = 0
    for start in range(n):
        i = start
        length = 0
        while not seen[i]:
            seen[i] = True  # viz: walk
            i = place[b[i]]
            length += 1
        if length:
            odd ^= (length - 1) % 2
    return 1 << odd


def can_reach(k, a, b):
    # Return True if row a can become row b by reversing windows of exactly k cards.
    n = len(a)
    if a == b:
        return True
    if n == k:
        return b == a[::-1]
    if n == k + 1:
        straight, mirror = turns(a, b), turns(a[::-1], b)
        if n % 2 == 1:
            return straight + mirror > 0
        return straight % 2 == 1 or mirror >= 2
    if k % 2 == 0:
        if sorted(a) != sorted(b):
            return False
        return k % 4 == 2 or parities(a, b) % 2 == 1
    a1, b1, a2, b2 = a[::2], b[::2], a[1::2], b[1::2]
    if sorted(a1) != sorted(b1) or sorted(a2) != sorted(b2):
        return False
    first = parities(a1, b1)
    if n == k + 2:
        m = len(a2)
        straight, mirror = turns(a2, b2), turns(a2[::-1], b2)
        allowed = 0
        for d in range(2):
            if straight >> d & 1:
                allowed |= 1 << d * (m - 1) % 2
            if mirror >> d & 1:
                allowed |= 1 << ((m - 1) // 2 + d * (m - 1)) % 2
        return first & allowed > 0
    if k % 4 == 3:
        return True
    second = parities(a2, b2)
    if k % 8 == 1:
        return first % 2 == 1 and second % 2 == 1
    return first & second > 0


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    out = []
    for _ in range(data[0]):
        n, k = data[at], data[at + 1]
        a = data[at + 2:at + 2 + n]
        b = data[at + 2 + n:at + 2 + 2 * n]
        at += 2 + 2 * n
        out.append("YES" if can_reach(k, a, b) else "NO")
    print("\n".join(out))


main()
