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
        u = [c[0] * x + c[1] * y + c[2] * z for c in prefix[l - 1]]
        a, b, c = prefix[r]
        spot = tuple(a[i] * u[0] + b[i] * u[1] + c[i] * u[2] for i in range(3))
        answer.append(spot)  # viz: ask
    return answer


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    plan = data[2]
    queries = [tuple(int(v) for v in data[3 + 5 * i:8 + 5 * i]) for i in range(q)]
    print("\n".join("%d %d %d" % p for p in final_spots(plan, queries)))


main()
