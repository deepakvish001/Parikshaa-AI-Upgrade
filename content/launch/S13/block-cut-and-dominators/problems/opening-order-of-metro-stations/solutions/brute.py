import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s, t = data[:4]
    near = {v: set() for v in range(1, n + 1)}
    for a, b in zip(data[4::2], data[5::2]):
        near[a].add(b)
        near[b].add(a)

    def joined(group):
        if not group:
            return True
        start = min(group)
        seen, todo = {start}, [start]
        while todo:
            for x in near[todo.pop()] & group:
                if x not in seen:
                    seen.add(x)
                    todo.append(x)
        return len(seen) == len(group)

    failed = set()

    def go(route):
        is_open = frozenset(route)
        if is_open in failed:
            return None
        closed = frozenset(near) - is_open
        if joined(is_open) and joined(closed):
            if not closed:
                return route
            for x in sorted(closed):
                if x != t or len(closed) == 1:
                    found = go(route + [x])
                    if found:
                        return found
        failed.add(is_open)
        return None

    print(*(go([s]) or [-1]))


main()
