import sys


def main():
    n = int(sys.stdin.readline())
    spot = {d: divmod(d - 1, 3) for d in range(1, 10)}
    spot[0] = (3, 1)
    near = {}
    for d, (r, c) in spot.items():
        near[d] = [e for e, (x, y) in spot.items() if (r - x) ** 2 + (c - y) ** 2 == 5]
    total = 0
    stack = [(d, 1) for d in range(10)]
    while stack:
        digit, length = stack.pop()
        if length == n:
            total += 1
            continue
        for other in near[digit]:
            stack.append((other, length + 1))
    print(total % 1000000007)


main()
