import sys


def main():
    data = sys.stdin.read().split()
    p = data[0]
    one = int(p.replace("?", "0"), 2)
    free = int("".join("1" if c == "?" else "0" for c in p), 2)
    for token in data[2:]:
        v = int(token)
        while v >> len(p) == 0 and (v ^ one) & ~free:
            v += 1
        print(v if v >> len(p) == 0 else -1)


main()
