import sys


def search(p, text, x):
    if len(text) == len(p):
        return int(text, 2) if int(text, 2) >= x else -1
    for digit in ("01" if p[len(text)] == "?" else p[len(text)]):
        start = text + digit
        if int(start + "1" * (len(p) - len(start)), 2) >= x:
            found = search(p, start, x)
            if found >= 0:
                return found
    return -1


def main():
    data = sys.stdin.read().split()
    print("\n".join(str(search(data[0], "", int(t))) for t in data[2:]))


main()
