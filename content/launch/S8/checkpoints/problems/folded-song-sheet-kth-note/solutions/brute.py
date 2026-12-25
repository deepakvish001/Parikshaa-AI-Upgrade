import sys


def main():
    data = sys.stdin.read().split()
    k, sheet = int(data[0]), data[1]
    groups = [[]]
    number = ""
    for ch in sheet:
        if ch.isdigit():
            number += ch
        elif ch == "(":
            inside = []
            groups[-1].append((int(number), inside))
            groups.append(inside)
            number = ""
        elif ch == ")":
            groups.pop()
        else:
            groups[-1].append((1, ch))

    def measure(parts):
        return sum(times * (1 if isinstance(what, str) else measure(what)) for times, what in parts)

    def find(parts, k):
        for times, what in parts:
            one = 1 if isinstance(what, str) else measure(what)
            if k > times * one:
                k -= times * one
            elif isinstance(what, str):
                return what
            else:
                return find(what, (k - 1) % one + 1)
        return "-"

    print(find(groups[0], k))


main()
