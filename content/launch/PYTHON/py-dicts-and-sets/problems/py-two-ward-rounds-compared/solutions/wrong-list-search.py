import sys


def compare_rounds(morning, evening):
    every = []
    for x in morning + evening:
        if x not in every:
            every.append(x)
    both = [x for x in every if x in morning and x in evening]
    only = [x for x in every if x in morning and x not in evening]
    once = [x for x in every if (x in morning) != (x in evening)]
    return set(every), set(both), set(only), set(once)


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
