import sys


class Node:
    def __init__(self):
        self.kids = {}
        self.route = None
        self.tail = None


class Route:
    def __init__(self, service, limit):
        self.service = service
        self.limit = limit
        self.times = deque()


class Router:
    def __init__(self, w):
        self.w = w
        self.root = Node()

    def find(self, pattern):
        words = pattern.split("/")[1:]
        slot = "route"
        if words[-1] == "**":
            words.pop()
            slot = "tail"
        node = self.root
        for word in words:
            if word not in node.kids:
                node.kids[word] = Node()
            node = node.kids[word]
        return node, slot

    def add(self, pattern, service, limit):
        node, slot = self.find(pattern)
        had = getattr(node, slot) is not None
        route = Route(service, limit)
        if had:
            route.times = getattr(node, slot).times
        setattr(node, slot, route)
        return "REPLACED" if had else "ADDED"

    def remove(self, pattern):
        node, slot = self.find(pattern)
        if getattr(node, slot) is None:
            return "ERR not_found"
        setattr(node, slot, None)
        return "DELETED"

    def call(self, t, path):
        words = path.split("/")[1:]
        matched = False

        def take(route):
            nonlocal matched
            if route is None:
                return None
            matched = True
            while route.times and route.times[0] <= t - self.w:
                route.times.popleft()
            if len(route.times) >= route.limit:
                return None
            route.times.append(t)
            return route.service

        def walk(node, i):
            if i == len(words):
                return take(node.route)
            for key in (words[i], "*"):
                if key in node.kids:
                    got = walk(node.kids[key], i + 1)
                    if got is not None:
                        return got
            return take(node.tail)

        got = walk(self.root, 0)
        answer = got if got is not None else ("ERR limit" if matched else "ERR no_route")
        return answer  # viz: call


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
