import sys


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)

    def number(at):
        end = at
        while end < n and s[end].isdigit():
            end += 1
        return int(s[at:end] or "1")

    total = {}
    for i in range(n):
        if not s[i].isupper():
            continue
        j = i + 1
        while j < n and s[j].islower():
            j += 1
        name = s[i:j]
        amount = number(j)
        depth = 0
        for at in range(j, n):
            if s[at] == "(":
                depth += 1
            elif s[at] == ")":
                if depth:
                    depth -= 1
                else:
                    amount *= number(at + 1)
        total[name] = total.get(name, 0) + amount
    for key in sorted(total):
        print(key, total[key])


main()
