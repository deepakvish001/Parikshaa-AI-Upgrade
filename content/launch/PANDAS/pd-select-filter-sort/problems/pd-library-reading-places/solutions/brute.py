import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    pos = 1
    for _ in range(data[0]):
        n = data[pos]
        pages = data[pos + 1:pos + 1 + n]
        pos += 1 + n
        order = sorted(range(n), key=lambda i: (-pages[i], i))
        first, last, shelf, token = {}, {}, {}, [0] * n
        for where, i in enumerate(order, 1):
            v = pages[i]
            if v not in first:
                first[v] = where
                shelf[v] = len(shelf) + 1
            last[v] = where
            token[i] = where
        out = []
        for i, v in enumerate(pages):
            out.append(f"{first[v]},{shelf[v]},{(first[v] + last[v]) / 2:.1f},{token[i]}")
        print(" ".join(out))


main()
