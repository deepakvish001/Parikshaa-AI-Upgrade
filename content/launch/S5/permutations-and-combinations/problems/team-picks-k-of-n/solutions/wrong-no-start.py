import sys

sys.setrecursionlimit(10000)


def pick_teams(n, k, cur, lines):
    if len(cur) == k:
        lines.append(" ".join(map(str, cur)))
        return 1
    ways = 0
    # Wrong: every call tries the players from 1 again (no start index) and only skips
    # players already in cur, so the team {1, 2} also comes out as "2 1": these are orders, not teams.
    for p in range(1, n + 1):
        if p in cur:
            continue
        cur.append(p)
        ways += pick_teams(n, k, cur, lines)
        cur.pop()
    return ways


def main():
    n, k = map(int, sys.stdin.read().split()[:2])
    lines = []
    count = pick_teams(n, k, [], lines)
    lines.append(str(count))
    sys.stdout.write("\n".join(lines) + "\n")


main()
