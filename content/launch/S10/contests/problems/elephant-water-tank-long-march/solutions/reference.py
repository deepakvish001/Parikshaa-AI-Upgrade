import sys


def long_march(cap, a, ops):
    # ops holds (kind, i, v). Return the answers of the operations of kind 2.
    n = len(a)
    size = 1
    while size < n:
        size *= 2
    never = 10 ** 18
    s = [0] * (2 * size)
    c = [cap] * (2 * size)
    need = [0] * (2 * size)

    def leaf(i, v):
        k = size + i
        s[k] = v
        c[k] = min(cap, cap + v)
        need[k] = max(0, -v) if cap + v >= 0 else never

    def pull(k):
        x, y = 2 * k, 2 * k + 1
        s[k] = s[x] + s[y]
        c[k] = min(c[x] + s[y], c[y])
        if c[x] < need[y]:
            need[k] = never
        else:
            need[k] = max(need[x], need[y] - s[x])

    for i in range(n):
        leaf(i, a[i])
    for k in range(size - 1, 0, -1):
        pull(k)
    out = []
    for kind, i, v in ops:
        if kind == 1:
            leaf(i - 1, v)
            k = (size + i - 1) // 2
            while k:
                pull(k)
                k //= 2
            continue
        water, k, answer = v, size + i - 1, -1
        while True:
            if water >= need[k]:
                water = min(water + s[k], c[k])
                while k & 1:
                    k //= 2
                if k == 0:
                    break
                k += 1
                continue
            while k < size:
                k *= 2
                if water >= need[k]:
                    water = min(water + s[k], c[k])
                    k += 1
            answer = k - size + 1
            break
        if answer > n:
            answer = -1
        out.append(answer)  # viz: march
    return out


def main():
    data = sys.stdin.read().split()
    n, q, cap = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    rest = [int(x) for x in data[3 + n:]]
    ops = [(rest[3 * j], rest[3 * j + 1], rest[3 * j + 2]) for j in range(q)]
    print("\n".join(map(str, long_march(cap, a, ops))))


main()
