import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    log = []
    follows = set()
    for _ in range(q):
        kind, a = next(data), next(data)
        if kind == 1:
            log.append(a)
        elif kind == 2:
            follows.add((a, next(data)))
        elif kind == 3:
            follows.discard((a, next(data)))
        else:
            seen = []
            number = len(log)
            while number > 0 and len(seen) < 10:
                who = log[number - 1]
                if who == a or (a, who) in follows:
                    seen.append(number)
                number -= 1
            print(*(seen or [-1]))


main()
