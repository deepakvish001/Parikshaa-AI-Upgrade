import sys


def main():
    q, key, a, b = sys.stdin.read().split()
    q = int(q)
    best = (0, 0, 0)
    for start in range(q):
        found = []
        for i in range(start, q):
            if a[i] == "-" or b[i] == "-":
                continue
            if a[i] != b[i] or a[i] == key[i]:
                break
            found.append(i + 1)
        if found and found[0] == start + 1 and len(found) > best[0]:
            best = (len(found), found[0], found[-1])
    print(*best)


main()
