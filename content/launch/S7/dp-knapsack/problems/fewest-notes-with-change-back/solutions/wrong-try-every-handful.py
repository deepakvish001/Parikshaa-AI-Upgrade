import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    x = data[1]
    values = data[2:]
    g = 0
    for v in values:
        while v:
            g, v = v, g % v
    if x % g:
        print(-1)
        return

    def go(total, left):
        if left == 0:
            return total == x
        for v in values:
            if go(total + v, left - 1) or go(total - v, left - 1):
                return True
        return False

    notes = 1
    while not go(0, notes):
        notes += 1
    print(notes)


main()
