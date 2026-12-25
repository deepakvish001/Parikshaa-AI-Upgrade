import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    tickets = sorted((data[1 + 2 * i], data[2 + 2 * i]) for i in range(n))
    used = [False] * n
    route = ["depot"]

    def go():
        if len(route) == n + 1:
            return True
        for i, (a, b) in enumerate(tickets):
            if not used[i] and a == route[-1]:
                used[i] = True
                route.append(b)
                if go():
                    return True
                route.pop()
                used[i] = False
        return False

    go()
    print(*route)


main()
