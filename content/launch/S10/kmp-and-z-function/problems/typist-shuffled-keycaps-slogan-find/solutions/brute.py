import sys


def fits(p, part):
    there, back = {}, {}
    for a, b in zip(p, part):
        if a.isdigit() or b.isdigit():
            if a != b:
                return False
        elif there.setdefault(a, b) != b or back.setdefault(b, a) != a:
            return False
    return True


def main():
    p, t = sys.stdin.read().split()
    found = [i + 1 for i in range(len(t) - len(p) + 1) if fits(p, t[i:i + len(p)])]
    print(len(found), found[0] if found else -1)


main()
