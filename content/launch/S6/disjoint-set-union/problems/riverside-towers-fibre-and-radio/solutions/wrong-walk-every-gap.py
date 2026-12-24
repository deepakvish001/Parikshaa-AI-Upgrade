import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    fibre = [False] * (n + 1)
    label = list(range(n + 1))
    count = n

    def link(a, b):
        nonlocal count
        x, y = label[a], label[b]
        if x != y:
            for s in range(1, n + 1):
                if label[s] == y:
                    label[s] = x
            count -= 1

    for i in range(q):
        t, a, b = (int(z) for z in data[2 + 3 * i:5 + 3 * i])
        laid = 0
        if t == 1:
            for gap in range(a, b):
                if not fibre[gap]:
                    fibre[gap] = True
                    laid += 1
                    link(gap, gap + 1)
        else:
            link(a, b)
        print(laid, count)


main()
