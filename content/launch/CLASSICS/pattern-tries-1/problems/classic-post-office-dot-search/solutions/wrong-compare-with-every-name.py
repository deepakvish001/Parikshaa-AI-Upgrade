import sys


def main():
    data = sys.stdin.read().split()
    names = []
    for i in range(int(data[0])):
        op, text = data[1 + 2 * i], data[2 + 2 * i]
        if op == "add":
            names.append(text)
            continue
        found = False
        for name in names:
            if len(name) == len(text) and all(p == "." or p == c for p, c in zip(text, name)):
                found = True
                break
        print("yes" if found else "no")


main()
