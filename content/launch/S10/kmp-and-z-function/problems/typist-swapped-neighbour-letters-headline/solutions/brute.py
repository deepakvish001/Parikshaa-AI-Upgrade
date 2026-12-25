import sys


def main():
    data = sys.stdin.read().split()
    p, t = data[0], data[1]
    m = len(p)
    found = []
    for i in range(len(t) - m + 1):
        window = list(t[i:i + m])
        ok = "".join(window) == p
        for x in range(m - 1):
            window[x], window[x + 1] = window[x + 1], window[x]
            if "".join(window) == p:
                ok = True
            window[x], window[x + 1] = window[x + 1], window[x]
        if ok:
            found.append(i + 1)
    print(len(found), found[0] if found else 0)


main()
