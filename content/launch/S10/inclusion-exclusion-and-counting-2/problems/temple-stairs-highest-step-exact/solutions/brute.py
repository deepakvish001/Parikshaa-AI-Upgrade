import sys


def main():
    n, a, b, h = map(int, sys.stdin.read().split())
    if a > h or b > h:
        print(0)
        return
    now = {(a, a == h): 1}
    for _ in range(n):
        later = {}
        for (step, rang), ways in now.items():
            for to in (step - 1, step + 1):
                if 0 <= to <= h:
                    key = (to, rang or to == h)
                    later[key] = (later.get(key, 0) + ways) % 1000000007
        now = later
    print(now.get((b, True), 0))


main()
