import sys


def main():
    s = sys.stdin.read().split()[0]
    total = {}
    i = 0
    while i < len(s):
        c = s[i]
        i += 1
        name = ""
        if c.isupper():
            name = c
            while i < len(s) and s[i].islower():
                name += s[i]
                i += 1
        j = i
        while j < len(s) and s[j].isdigit():
            j += 1
        k = int(s[i:j] or "1")
        if c == "(":
            continue
        i = j
        if c == ")":
            for key in total:
                total[key] *= k
        else:
            total[name] = total.get(name, 0) + k
    for key in sorted(total):
        print(key, total[key])


main()
