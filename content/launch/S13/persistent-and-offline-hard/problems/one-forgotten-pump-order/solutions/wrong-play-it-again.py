import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    h = data[2:2 + n]
    orders = [data[at:at + 4] for at in range(2 + n, len(data), 4)]
    out = []
    for skip in range(q):
        now = h[:]
        for i, (k, l, r, b) in enumerate(orders):
            if i == skip:
                continue
            for w in range(l - 1, r):
                if k == 1 and now[w] < b or k == 2 and now[w] > b:
                    now[w] = b
        out.append(sum(now))
    print(*out)


main()
