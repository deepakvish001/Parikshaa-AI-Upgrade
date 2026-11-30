import sys

sys.setrecursionlimit(10000)


def seat_all(names, used, cur, lines):
    n = len(names)
    # Base case: every chair has a guest, so cur is one finished order.
    if len(cur) == n:
        lines.append(" ".join(cur))  # viz: leaf
        return 1
    ways = 0
    # Leap of faith: the call below lists every order of the free guests after cur, in order.
    # Try the free guests on the next chair in input order: guest 0 first, then guest 1, ...
    for g in range(n):
        if used[g]:
            continue
        used[g] = True
        cur.append(names[g])  # viz: place
        ways += seat_all(names, used, cur, lines)
        # Backtrack: take the guest off the chair and mark them free again.
        cur.pop()
        used[g] = False  # viz: back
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
