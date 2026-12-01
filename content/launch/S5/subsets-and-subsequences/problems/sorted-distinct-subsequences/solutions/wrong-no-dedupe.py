import sys

sys.setrecursionlimit(10000)


def collect_subsequences(s, i, cur, found):
    if i == len(s):
        if cur:
            # Wrong: a list keeps every copy. When a letter repeats, the same word is made
            # by different picks of positions, and it is printed (and counted) more than once.
            found.append("".join(cur))
        return
    collect_subsequences(s, i + 1, cur, found)
    cur.append(s[i])
    collect_subsequences(s, i + 1, cur, found)
    cur.pop()


def main():
    s = sys.stdin.read().split()[0]
    found = []
    collect_subsequences(s, 0, [], found)
    order = sorted(found)
    out = order + [str(len(order))]
    sys.stdout.write("\n".join(out) + "\n")


main()
