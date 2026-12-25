import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    shelves, lines, pick = set(), set(), []

    def go(i):
        if i == n:
            return True
        for c in (0, 1):
            r, p = data[1 + 4 * i + 2 * c], data[2 + 4 * i + 2 * c]
            if r not in shelves and p not in lines:
                shelves.add(r)
                lines.add(p)
                pick.append("AB"[c])
                if go(i + 1):
                    return True
                pick.pop()
                shelves.remove(r)
                lines.remove(p)
        return False

    if go(0):
        print("YES")
        print("".join(pick))
    else:
        print("NO")


main()
