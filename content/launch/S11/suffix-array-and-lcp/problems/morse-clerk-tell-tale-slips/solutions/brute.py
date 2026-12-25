import sys


def main():
    s = sys.stdin.read().split()[0]
    letters = sorted(set(s))
    middles = {s[i:j] for i in range(len(s)) for j in range(i, len(s) + 1)}
    found = set()
    for u in middles:
        left = [a for a in letters if a + u in s]
        right = [b for b in letters if u + b in s]
        for a in left:
            for b in right:
                if a + u + b not in s:
                    found.add(a + u + b)
    print(len(found), sum(len(w) for w in found))


main()
