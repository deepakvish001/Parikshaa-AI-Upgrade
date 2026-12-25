import sys


def left_on_cart(n, m, need, book):
    # need[s] for s = 1..m, book is the arrival order. Return the series left, bottom first.
    stack = []
    for s in book:
        if stack and stack[-1][0] == s:
            stack[-1][1] += 1  # viz: more
        else:
            stack.append([s, 1])  # viz: put
        if stack[-1][1] == need[s]:
            stack.pop()  # viz: lift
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
