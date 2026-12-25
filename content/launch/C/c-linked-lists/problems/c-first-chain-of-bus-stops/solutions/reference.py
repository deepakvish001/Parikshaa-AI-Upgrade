import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    routes = {"1": [], "2": []}
    for i in range(q):
        routes[data[1 + 2 * i]].append(data[2 + 2 * i])
    for key in ("1", "2"):
        print(f"{len(routes[key])}:" + "".join(" " + c for c in routes[key]))


main()
