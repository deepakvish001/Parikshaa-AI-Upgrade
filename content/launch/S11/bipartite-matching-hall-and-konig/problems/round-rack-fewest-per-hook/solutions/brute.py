import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[:2]
    fits = []
    for i in range(k):
        l, r = data[2 + 2 * i], data[3 + 2 * i]
        hooks = []
        h = l
        while True:
            hooks.append(h)
            if h == r:
                break
            h = h % n + 1
        fits.append(hooks)
    for c in range(1, k + 1):
        owner = {}

        def place(a, seen):
            for h in fits[a]:
                for copy in range(c):
                    spot = (h, copy)
                    if spot not in seen:
                        seen.add(spot)
                        if spot not in owner or place(owner[spot], seen):
                            owner[spot] = a
                            return True
            return False

        if all(place(a, set()) for a in range(k)):
            print(c)
            return


main()
