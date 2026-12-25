import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    val = [0] + data[1:n + 1]
    after = [0] + data[n + 1:2 * n + 1]
    side = [0] + data[2 * n + 1:3 * n + 1]

    def chain(node):
        out = []
        while node:
            out.append(node)
            node = after[node]
        return out

    order = chain(1)
    done = set()
    changed = True
    while changed:
        changed = False
        for at in range(len(order)):
            node = order[at]
            if side[node] and node not in done:
                done.add(node)
                order[at + 1:at + 1] = chain(side[node])
                changed = True
                break
    print(*[val[node] for node in order])


main()
