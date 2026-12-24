import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    names = []
    at = 1
    for _ in range(q):
        if data[at] == "add":
            names.append(data[at + 1])
            at += 2
            continue
        p, k = data[at + 1], int(data[at + 2])
        at += 3
        found = sorted(set(name for name in names if name.startswith(p)))
        print(found[k - 1] if k <= len(found) else "-")


main()
