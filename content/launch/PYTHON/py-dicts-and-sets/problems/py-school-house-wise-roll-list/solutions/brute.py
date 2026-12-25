import sys


def main():
    words = sys.stdin.read().split()
    n = int(words[0])
    names = words[1:2 * n + 1:2]
    houses = words[2:2 * n + 2:2]
    order = []
    for h in houses:
        if h not in order:
            order.append(h)
    for h in order:
        found = []
        for i in range(n):
            if houses[i] == h and names[i] not in found:
                found.append(names[i])
        print(h, len(found), " ".join(found))


main()
