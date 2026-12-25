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
        a, b, c = prefix[r]
        v = [a[i] * x + b[i] * y + c[i] * z for i in range(3)]
        spot = tuple(k[0] * v[0] + k[1] * v[1] + k[2] * v[2] for k in prefix[l - 1])
        answer.append(spot)  # viz: ask
    return answer


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    plan = data[2]
    queries = [tuple(int(v) for v in data[3 + 5 * i:8 + 5 * i]) for i in range(q)]
    print("\n".join("%d %d %d" % p for p in final_spots(plan, queries)))


main()
