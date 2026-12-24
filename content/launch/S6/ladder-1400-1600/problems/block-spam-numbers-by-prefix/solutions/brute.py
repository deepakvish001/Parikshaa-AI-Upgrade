import sys


def main():
    data = sys.stdin.read().split()
    b, g, m = int(data[0]), int(data[1]), int(data[2])
    spam = data[3:3 + b]
    good = data[3 + b:]
    rules = set()
    for s in spam:
        for length in range(m, len(s) + 1):
            start = s[:length]
            if not any(x.startswith(start) for x in good):
                rules.add(start)
    rules = sorted(rules)
    for size in range(1, len(set(spam)) + 1):
        for group in itertools.combinations(rules, size):
            if all(s.startswith(group) for s in spam):
                print(size)
                return
    print(-1)


import itertools
main()
