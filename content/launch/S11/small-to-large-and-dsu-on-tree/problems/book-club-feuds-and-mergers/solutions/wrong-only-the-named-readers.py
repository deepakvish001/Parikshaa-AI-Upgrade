import sys


def answer_events(n, t, a, b):
    # event i is (t[i], a[i], b[i]). Return one character, Y or N, for each event.
    parent = list(range(n + 1))
    enemies = [set() for _ in range(n + 1)]
    weight = [0] * (n + 1)
    out = []

    def root(v):
        while parent[v] != v:
            parent[v] = parent[parent[v]]
            v = parent[v]
        return v

    for kind, first, second in zip(t, a, b):
        x, y = root(first), root(second)
        if kind == 2 and x != y:
            if second in enemies[first]:
                out.append("N")
            else:
                parent[y] = x
                out.append("Y")
            continue
        if kind == 1 and x != y:
            enemies[first].add(second)
            enemies[second].add(first)
            out.append("Y")
            continue
        if kind == 1:
            if x == y:
                out.append("N")
                continue
            enemies[x].add(y)
            enemies[y].add(x)  # viz: feud
            weight[x] += 1
            weight[y] += 1
            out.append("Y")
        elif x == y:
            out.append("Y")
        elif y in enemies[x]:
            out.append("N")  # viz: refuse
        else:
            if weight[x] < weight[y]:
                x, y = y, x
            parent[y] = x  # viz: merge
            weight[x] += weight[y]
            for other in enemies[y]:
                enemies[other].remove(y)
                enemies[other].add(x)
                enemies[x].add(other)
            enemies[y] = set()
            out.append("Y")
    return "".join(out)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = [int(x) for x in data[2:]]
    print(answer_events(n, nums[0::3], nums[1::3], nums[2::3]))


main()
