import sys
from collections import Counter


def main():
    data = sys.stdin.read().split()
    target, sheets = data[0], data[2:]
    states = {tuple(sorted(Counter(target).items())): 0}
    for word in sheets:
        have = Counter(word)
        for left, used in list(states.items()):
            after = tuple(sorted((Counter(dict(left)) - have).items()))
            if used + 1 < states.get(after, 99):
                states[after] = used + 1
    print(states.get((), -1))


main()
