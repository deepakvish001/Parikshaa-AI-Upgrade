import sys


def main():
    data = sys.stdin.read().split()
    names = []
    for kind, s in zip(data[1::2], data[2::2]):
        if kind == "add":
            names.append(s)
            continue
        full = False
        start = False
        for name in names:
            if name == s:
                full = True
            if name[:len(s)] == s:
                start = True
        print("FULL" if full else "START" if start else "NONE")


main()
