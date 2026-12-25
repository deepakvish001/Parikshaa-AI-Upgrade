import sys


def turn(v, ch):
    x, y, z = v
    if ch == "X":
        return (x, -z, y)
    if ch == "x":
        return (x, z, -y)
    if ch == "Y":
        return (z, y, -x)
    if ch == "y":
        return (-z, y, x)
    if ch == "Z":
        return (-y, x, z)
    return (y, -x, z)


def final_spots(plan, queries):
    # queries[i] = (l, r, x, y, z). Return a list of (x, y, z).
    prefix = [((1, 0, 0), (0, 1, 0), (0, 0, 1))]
    letters = list(plan)
    for ch in letters:
        a, b, c = prefix[-1]
        prefix.append((turn(a, ch), turn(b, ch), turn(c, ch)))  # viz: grow
    answer = []
    for l, r, x, y, z in queries:
        if not hasattr(turn, "net"):
            turn.net = [(0, 0, 0)]
            for ch in plan:
                k = list(turn.net[-1])
                k["xyz".index(ch.lower())] += 1 if ch.isupper() else -1
                turn.net.append(tuple(k))
        spot = (x, y, z)
        for axis, name in enumerate("XYZ"):
            for _ in range((turn.net[r][axis] - turn.net[l - 1][axis]) % 4):
                spot = turn(spot, name)
        answer.append(spot)  # viz: ask
    return answer


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    plan = data[2]
    queries = [tuple(int(v) for v in data[3 + 5 * i:8 + 5 * i]) for i in range(q)]
    print("\n".join("%d %d %d" % p for p in final_spots(plan, queries)))


main()
