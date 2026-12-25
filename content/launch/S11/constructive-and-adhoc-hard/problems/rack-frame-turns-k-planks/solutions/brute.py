import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, s = int(data[at]), int(data[at + 1]), data[at + 2]
        at += 3
        start = sum(1 << i for i in range(n) if s[i] == "1")
        masks = [sum(1 << ((i + u) % n) for u in range(k)) for i in range(n)]
        paths = {start: []}
        layer = [start]
        while layer and 0 not in paths:
            later = []
            for state in layer:
                for i, mask in enumerate(masks):
                    if state ^ mask not in paths:
                        paths[state ^ mask] = paths[state] + [i + 1]
                        later.append(state ^ mask)
            layer = later
        print(-1 if 0 not in paths else " ".join(map(str, [len(paths[0])] + paths[0])))


main()
