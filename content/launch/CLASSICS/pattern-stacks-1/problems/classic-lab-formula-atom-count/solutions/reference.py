import sys


def atom_counts(formula):
    # Return a list of (name, total) pairs in alphabetical order of the names.
    total = {}
    outer = [1]
    pending = 1
    i = len(formula) - 1
    while i >= 0:
        j = i
        if formula[i].isdigit():
            while formula[j - 1].isdigit():
                j -= 1
            pending = int(formula[j:i + 1])
        elif formula[i] == ")":
            outer.append(outer[-1] * pending)  # viz: open
            pending = 1
        elif formula[i] == "(":
            outer.pop()  # viz: close
            pending = 1
        else:
            while formula[j].islower():
                j -= 1
            name = formula[j:i + 1]
            total[name] = total.get(name, 0) + outer[-1] * pending  # viz: atom
            pending = 1
        i = j - 1
    return sorted(total.items())


def main():
    formula = sys.stdin.read().split()[0]
    for name, amount in atom_counts(formula):
        print(name, amount)


main()
