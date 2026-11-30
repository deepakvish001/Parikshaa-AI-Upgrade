import sys

sys.setrecursionlimit(10000)


def collect_subsequences(s, i, cur, found):
    # Base case: every letter is decided; cur spells one subsequence.
    if i == len(s):
        if cur:  # the empty subsequence is not wanted
            word = "".join(cur)
            found.add(word)  # a set keeps one copy of each word
            size = len(found)  # viz: leaf
        return
    # Skip s[i], then take it. The order of the two calls does not matter: we sort at the end.
    collect_subsequences(s, i + 1, cur, found)
    cur.append(s[i])
    collect_subsequences(s, i + 1, cur, found)
    # Backtrack: undo the take.
    cur.pop()


def main():
    s = sys.stdin.read().split()[0]
    found = set()
    collect_subsequences(s, 0, [], found)
    order = sorted(found)  # viz: sorted
    out = order + [str(len(order))]
    sys.stdout.write("\n".join(out) + "\n")


main()
