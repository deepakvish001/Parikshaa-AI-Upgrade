import sys


class Router:
    def __init__(self, w):
        pass

    def find(self, pattern):
        pass

    def add(self, pattern, service, limit):
        # TODO: your code here
        return "ADDED"

    def remove(self, pattern):
        # TODO: your code here
        return "ERR not_found"

    def call(self, t, path):
        # TODO: your code here
        return "ERR no_route"


def main():
    lines = sys.stdin.read().split("\n")
    w, q = map(int, lines[0].split())
    router = Router(w)
    for line in lines[1:q + 1]:
        part = line.split()
        if part[0] == "ADD":
            print(router.add(part[1], part[2], int(part[3])))
        elif part[0] == "DEL":
            print(router.remove(part[1]))
        else:
            print(router.call(int(part[1]), part[2]))


from collections import deque

main()
