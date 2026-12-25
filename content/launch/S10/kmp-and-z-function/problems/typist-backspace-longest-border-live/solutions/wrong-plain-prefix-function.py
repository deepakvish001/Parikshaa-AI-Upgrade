import sys


def main():
    keys = sys.stdin.read().split()[0]
    page = []
    pi = [0]
    out = []
    for ch in keys:
        if ch == "<":
            if page:
                page.pop()
                pi.pop()
        else:
            k = pi[-1]
            while k > 0 and page[k] != ch:
                k = pi[k]
            k = k + 1 if page and page[k] == ch else 0
            page.append(ch)
            pi.append(k)
        out.append(pi[-1])
    print(*out)


main()
