import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    val, left, right = [0] + d[1::3], [0] + d[2::3], [0] + d[3::3]
    order, stack, x = [], [], 1
    while stack or x:
        while x:
            stack.append(x)
            x = left[x]
        x = stack.pop()
        order.append(val[x])
        x = right[x]
    for i in range(n):
        for j in range(i + 1, n):
            order[i], order[j] = order[j], order[i]
            if all(order[k] < order[k + 1] for k in range(n - 1)):
                print(*sorted((order[i], order[j])))
                return
            order[i], order[j] = order[j], order[i]


main()
