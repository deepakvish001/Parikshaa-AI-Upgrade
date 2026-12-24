import sys


def left_on_cart(n, m, need, book):
    # need[s] for s = 1..m, book is the arrival order. Return the series left, bottom first.
    stack = []
    last, run = 0, 0
    for s in book:
        run = run + 1 if s == last else 1
        last = s
        stack.append([s, 1])
        if run == need[s]:
            del stack[-run:]
            last, run = 0, 0
    left = []
    for s, together in stack:
        left.extend([s] * together)
    return left


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    need = [0] + [int(x) for x in data[2:2 + m]]
    book = [int(x) for x in data[2 + m:]]
    left = left_on_cart(n, m, need, book)
    print(len(left))
    if left:
        print(*left)


main()
