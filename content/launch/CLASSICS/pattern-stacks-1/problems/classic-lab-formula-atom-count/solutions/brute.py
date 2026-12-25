import sys


def main():
    sys.setrecursionlimit(5000)
    text = sys.stdin.read().split()[0]
    at = 0

    def number():
        nonlocal at
        digits = ""
        while at < len(text) and text[at] in "0123456789":
            digits += text[at]
            at += 1
        return int(digits or "1")

    def group():
        nonlocal at
        table = {}
        while at < len(text) and text[at] != ")":
            if text[at] == "(":
                at += 1
                inner = group()
                at += 1
                times = number()
                for key, amount in inner.items():
                    table[key] = table.get(key, 0) + amount * times
            else:
                name = text[at]
                at += 1
                while at < len(text) and text[at].islower():
                    name += text[at]
                    at += 1
                table[name] = table.get(name, 0) + number()
        return table

    table = group()
    for name in sorted(table):
        print(name, table[name])


main()
