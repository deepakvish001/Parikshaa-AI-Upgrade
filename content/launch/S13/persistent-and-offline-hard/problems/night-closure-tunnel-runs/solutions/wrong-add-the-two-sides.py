import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, k = data[:3]
    ends = list(zip(data[3::2], data[4::2]))

    def joins(order):
        up = list(range(n + 1))
        out = [0]
        for a, b in order:
            while up[a] != a:
                up[a] = up[up[a]]
                a = up[a]
            while up[b] != b:
                up[b] = up[up[b]]
                b = up[b]
            up[a] = b
            out.append(out[-1] + (a != b))
        return out

    front = joins(ends)
    back = joins(ends[::-1])
    if n - front[m] > k:
        print(0)
        return
    total = 0
    r = 0
    for l in range(1, m + 1):
        r = max(r, l - 1)
        while r < m and front[l - 1] + back[m - r - 1] >= n - k:
            r += 1
        total += r - l + 1
    print(total)


main()
