import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    routes = data[2:2 + n]
    for word in data[2 + n:2 + n + q]:
        bay = int(word)
        print("Bay {}: route {}".format(bay, routes[bay - 1]))


main()
