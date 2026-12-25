import sys


def compare_rounds(morning, evening):
    first = set(morning)
    second = set(evening)
    return first | second, first & second, first - second, first - second


def main():
    lines = sys.stdin.read().split("\n")
    morning = lines[0].split()[1:]
    evening = lines[1].split()[1:]
    keep = (list(morning), list(evening))
    result = compare_rounds(morning, evening)
    if (morning, evening) != keep:
        print("the lists were changed")
        return
    for label, ids in zip(("any", "both", "morning", "once"), result):
        if not isinstance(ids, (set, frozenset)):
            print(label + ": not a set")
        else:
            print(label + ": " + (" ".join(sorted(ids)) or "-"))


main()
