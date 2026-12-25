import sys


def farthest_house(n, need, ops):
    # ops[k] is [1, i, x] or [2, l, s]. Return the answers of the type 2 messages.
    now = [0] + need
    tree = [0] * (n + 1)
    for i in range(1, n + 1):
        tree[i] += now[i]
        j = i + (i & -i)
        if j <= n:
            tree[j] += tree[i]
    top = 1
    while top * 2 <= n:
        top *= 2
    out = []
    for t, a, b in ops:
        if t == 1:
            change = b - now[a]
            now[a] = b
            while a <= n:
                tree[a] += change
                a += a & -a
        else:
            left = b - 1
            j = a - 1
            while j > 0:
                left += tree[j]
                j -= j & -j
            at, step = 0, top
            while step:
                if at + step <= n and tree[at + step] <= left:
                    at += step
                    left -= tree[at]
                step //= 2
            if at < n:
                total, j = 0, at + 1
                while j > 0:
                    total += tree[j]
                    j -= j & -j
                j = a - 1
                while j > 0:
                    total -= tree[j]
                    j -= j & -j
                if total == b:
                    at += 1
            out.append(at)  # viz: reach
    return out


def main():
    d = list(map(int, sys.stdin.buffer.read().split()))
    n, q = d[0], d[1]
    need = d[2:2 + n]
    ops = [d[k:k + 3] for k in range(2 + n, 2 + n + 3 * q, 3)]
    print("\n".join(map(str, farthest_house(n, need, ops))))


main()
