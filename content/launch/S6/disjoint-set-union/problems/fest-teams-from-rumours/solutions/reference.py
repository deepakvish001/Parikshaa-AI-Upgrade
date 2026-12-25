import sys


def root(parent, odd, x):
    # returns (leader, 1 if x is in the other team than the leader)
    path = []
    while parent[x] != x:
        path.append(x)
        x = parent[x]
    total = 0
    for node in reversed(path):
        total ^= odd[node]
        odd[node] = total
        parent[node] = x
    return x, total


def team_rumours(n, rumours):
    # rumours holds (t, a, b). Return (answers, false rumours, ways).
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    odd = [0] * (n + 1)
    groups = n
    false = 0
    answers = []
    for t, a, b in rumours:
        ra, pa = root(parent, odd, a)
        rb, pb = root(parent, odd, b)
        if t == 3:
            answers.append("unknown" if ra != rb else "different" if pa != pb else "same")
        elif ra == rb:
            false += (pa ^ pb) != t - 1
        else:
            if size[ra] < size[rb]:
                ra, rb = rb, ra
            parent[rb] = ra
            odd[rb] = pa ^ pb ^ (t - 1)
            size[ra] += size[rb]
            groups -= 1
        rb = root(parent, odd, b)[0]  # viz: rumour
    return answers, false, pow(2, groups, 1000000007)


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    rumours = [(int(data[i]), int(data[i + 1]), int(data[i + 2])) for i in range(2, 2 + 3 * q, 3)]
    answers, false, ways = team_rumours(n, rumours)
    for word in answers:
        print(word)
    print(false, ways)


main()
