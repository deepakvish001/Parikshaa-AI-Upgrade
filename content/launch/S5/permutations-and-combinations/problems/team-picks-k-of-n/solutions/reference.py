import sys

sys.setrecursionlimit(10000)


def pick_teams(n, k, start, cur, lines):
    # Base case: the team has k players, so cur is one finished team.
    if len(cur) == k:
        lines.append(" ".join(map(str, cur)))  # viz: leaf
        return 1
    need = k - len(cur)
    ways = 0
    # Leap of faith: the call below lists every team that starts with cur + [p], in order.
    # Only players after the last pick are tried (start), so a team never repeats in another order.
    # Prune: p needs need - 1 more players after it, so p goes up to n - need + 1 only.
    for p in range(start, n - need + 2):
        cur.append(p)  # viz: pick
        ways += pick_teams(n, k, p + 1, cur, lines)
        # Backtrack: drop p, so the next p is tried on the same chair.
        cur.pop()
    return ways  # viz: ret


def main():
    n, k = map(int, sys.stdin.read().split()[:2])
    lines = []
    count = pick_teams(n, k, 1, [], lines)
    lines.append(str(count))
    sys.stdout.write("\n".join(lines) + "\n")


main()
