import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    name = [data[1 + 3 * i].decode() for i in range(n)]
    team = [data[2 + 3 * i].decode() for i in range(n)]
    rating = [int(data[3 + 3 * i]) for i in range(n)]
    # Sort 1: by team, then input position, so each team's players sit together with its first player on top.
    by_team = sorted(range(n), key=lambda i: (team[i], i))
    first = [0] * n
    start = 0
    for k in range(n):
        i = by_team[k]
        if k == 0 or team[i] != team[by_team[k - 1]]:
            start = i
        first[i] = start   # viz: group
    # Sort 2 is stable: equal (first, -rating) keys keep their input order.
    order = sorted(range(n), key=lambda i: (first[i], -rating[i]))   # viz: sort
    for i in order:
        out.append(name[i])   # viz: emit
    sys.stdout.write("\n".join(out) + "\n")


main()
