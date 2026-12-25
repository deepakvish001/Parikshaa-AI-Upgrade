import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[:2]
    windows = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]

    def most(closed):
        grows = {}

        def place(i, seen):
            for day in range(windows[i][0], windows[i][1] + 1):
                if day != closed and day not in seen:
                    seen.add(day)
                    if day not in grows or place(grows[day], seen):
                        grows[day] = i
                        return True
            return False

        return sum(place(i, set()) for i in range(m))

    best = most(0)
    print(best)
    print("".join("1" if most(day) == best else "0" for day in range(1, n + 1)))


main()
