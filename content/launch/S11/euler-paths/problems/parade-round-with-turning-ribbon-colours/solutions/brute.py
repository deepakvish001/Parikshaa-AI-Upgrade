import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    lanes = [(int(data[2 + 3 * i]), int(data[3 + 3 * i]), data[4 + 3 * i]) for i in range(m)]
    start, second, first_colour = lanes[0]
    used = [False] * m
    used[0] = True
    order = [1]

    def walk(at, colour):
        if len(order) == m:
            return at == start and colour != first_colour
        for i, (a, b, c) in enumerate(lanes):
            if not used[i] and c != colour and at in (a, b):
                used[i] = True
                order.append(i + 1)
                if walk(a + b - at, c):
                    return True
                order.pop()
                used[i] = False
        return False

    if walk(second, first_colour):
        print("YES")
        print(*order)
    else:
        print("NO")


main()
