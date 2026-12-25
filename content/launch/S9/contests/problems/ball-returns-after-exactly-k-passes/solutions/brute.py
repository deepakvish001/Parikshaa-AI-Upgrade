import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    start = tuple(int(x) - 1 for x in data[2:])

    def length(p):
        at, steps = p[0], 1
        while at != 0:
            at = p[at]
            steps += 1
        return steps

    seen, layer, swaps = {start}, [start], 0
    while True:
        for p in layer:
            if length(p) == k:
                print(swaps)
                return
        after = []
        for p in layer:
            for x in range(n):
                for y in range(x + 1, n):
                    q = list(p)
                    q[x], q[y] = q[y], q[x]
                    q = tuple(q)
                    if q not in seen:
                        seen.add(q)
                        after.append(q)
        layer, swaps = after, swaps + 1


main()
