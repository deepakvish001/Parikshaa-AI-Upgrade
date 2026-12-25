import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    now = data[2]
    forces = [[] for _ in range(n)]
    never = [[] for _ in range(n)]
    for i in range(m):
        u, v = int(data[3 + 2 * i]), int(data[4 + 2 * i])
        a, b = abs(u) - 1, abs(v) - 1
        first = (u > 0) == (now[a] == "1")
        second = (v > 0) == (now[b] == "1")
        if first and second:
            never[a].append(b)
            never[b].append(a)
        elif first:
            forces[a].append(b)
        else:
            forces[b].append(a)
    best = []
    for start in range(n):
        seen = {start}
        order = [start]
        for x in order:
            for y in forces[x]:
                if y not in seen:
                    seen.add(y)
                    order.append(y)
        if any(y in seen for x in order for y in never[x]):
            continue
        found = sorted(x + 1 for x in order)
        if not best or (len(found), found) < (len(best), best):
            best = found
    print(len(best))
    if best:
        print(*best)


main()
