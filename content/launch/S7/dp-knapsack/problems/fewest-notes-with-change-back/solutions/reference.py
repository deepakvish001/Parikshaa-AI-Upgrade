import sys


def fewest_notes(n, x, value):
    big = max(value)
    back = big * big
    limit = x + back
    none = 10**9
    fewest = [0] + [none] * limit
    for v in value:
        for s in range(v, limit + 1):
            if fewest[s - v] + 1 < fewest[s]:
                fewest[s] = fewest[s - v] + 1
        now = fewest[x]  # viz: value
    answer = none
    for r in range(back + 1):
        total = fewest[x + r] + fewest[r]
        if total < answer:
            answer = total  # viz: change
    return answer if answer < none else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(fewest_notes(data[0], data[1], data[2:]))


main()
