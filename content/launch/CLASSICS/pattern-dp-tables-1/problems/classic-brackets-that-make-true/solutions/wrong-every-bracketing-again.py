import sys


def values(expr):
    if len(expr) == 1:
        return [expr == "T"]
    out = []
    for at in range(1, len(expr), 2):
        right = values(expr[at + 1:])
        for a in values(expr[:at]):
            for b in right:
                if expr[at] == "&":
                    out.append(a and b)
                elif expr[at] == "|":
                    out.append(a or b)
                else:
                    out.append(a != b)
    return out


def main():
    expr = sys.stdin.read().strip()
    print(sum(1 for v in values(expr) if v) % 1000000007)


main()
