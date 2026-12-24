import sys


def fewest_rules(spam, good, m):
    # Return the fewest rules, or -1.
    taken = set()
    for number in good:
        for length in range(1, len(number) + 1):
            taken.add(number[:length])
    rules = set()
    for j, number in enumerate(spam):
        length = m
        while length <= len(number) and any([x.startswith(number[:length]) for x in good]):
            length += 1
        if length > len(number):
            return -1
        rules.add(number[:length])  # viz: spam
    return len(rules)


def main():
    data = sys.stdin.read().split()
    b, m = int(data[0]), int(data[2])
    print(fewest_rules(data[3:3 + b], data[3 + b:], m))


main()
