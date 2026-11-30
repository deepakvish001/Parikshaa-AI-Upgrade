import sys

sys.setrecursionlimit(10000)


def seat_all(names, used, cur, lines):
    n = len(names)
    if len(cur) == n:
        lines.append(" ".join(cur))
        return 1
    ways = 0
    for g in range(n):
        if used[g]:
            continue
        used[g] = True
        cur.append(names[g])
        ways += seat_all(names, used, cur, lines)
        cur.pop()
        # Wrong: the guest is taken off the chair but never marked free again,
        # so after the first order every guest looks "used" and the search stops.
    return ways


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    names = data[1:1 + n]
    lines = []
    count = seat_all(names, [False] * n, [], lines)
    lines.append(str(count))
    sys.stdout.write("\n".join(lines) + "\n")


main()
