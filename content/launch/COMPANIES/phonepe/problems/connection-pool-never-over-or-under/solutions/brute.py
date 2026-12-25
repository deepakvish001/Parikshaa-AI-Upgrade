import sys


def main():
    cap, s, a, b = map(int, sys.stdin.read().split())
    ways = {(s, 0): 1}
    for _ in range(a + b):
        step = {}
        for (busy, taken), w in ways.items():
            if taken < a and busy + 1 <= cap:
                key = (busy + 1, taken + 1)
                step[key] = (step.get(key, 0) + w) % 1000000007
            if _ - taken < b and busy - 1 >= 0:
                key = (busy - 1, taken)
                step[key] = (step.get(key, 0) + w) % 1000000007
        ways = step
    print(sum(ways.values()) % 1000000007)


main()
