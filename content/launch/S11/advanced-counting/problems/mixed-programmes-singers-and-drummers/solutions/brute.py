import sys


def main():
    a, b = map(int, sys.stdin.read().split())
    groups = []

    def place(person):
        if person == a + b:
            return 1 if all(g == 3 for g in groups) else 0
        kind = 1 if person < a else 2
        total = 0
        for i in range(len(groups)):
            old = groups[i]
            groups[i] = old | kind
            total += place(person + 1)
            groups[i] = old
        groups.append(kind)
        total += place(person + 1)
        groups.pop()
        return total

    print(place(0) % 1000000007)


main()
