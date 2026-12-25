import sys


def main():
    data = sys.stdin.read().split()
    r, q = int(data[0]), int(data[1])
    routes = [[] for _ in range(r)]
    for j in range(q):
        op, i, x = data[2 + 3 * j:5 + 3 * j]
        route = routes[int(i) - 1]
        if op == "A":
            route.append(x)
        else:
            del route[int(x):]
        print(sum(len(a) for a in routes), route[-1] if route else -1)
    print("left 0")


main()
