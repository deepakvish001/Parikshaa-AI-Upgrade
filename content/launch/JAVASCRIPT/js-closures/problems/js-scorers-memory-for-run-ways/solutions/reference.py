import sys


def main():
    words = iter(map(int, sys.stdin.read().split()))
    shots = []
    for _ in range(2):
        k = next(words)
        shots.append([next(words) for _ in range(k)])
    saved = [{}, {}]
    fresh = [0]

    def solve(who, balls, runs):
        known = saved[who]
        if (balls, runs) in known:
            return known[(balls, runs)]
        fresh[0] += 1
        if runs < 0:
            value = 0
        elif balls == 0:
            value = 1 if runs == 0 else 0
        else:
            value = 0
            for s in shots[who]:
                value += solve(who, balls - 1, runs - s)
            value %= 1000000007
        known[(balls, runs)] = value
        return value

    for _ in range(next(words)):
        who, balls, runs = next(words), next(words), next(words)
        fresh[0] = 0
        value = solve(who - 1, balls, runs)
        print(value, fresh[0])


main()
