import sys


def can_top(bottom, rules):
    # rules is a list of strings "xyz". Return True if a top of one block can be reached.
    above = {}
    for rule in rules:
        above.setdefault(rule[:2], []).append(rule[2])
    failed = set()

    def build(row):
        if len(row) == 1:
            return True
        if len(row) in failed:
            return False

        def place(i, higher):
            if i == len(row) - 1:
                return build(higher)
            for block in above.get(row[i:i + 2], ()):
                if place(i + 1, higher + block):  # viz: place
                    return True
            return False

        if place(0, ""):
            return True
        failed.add(len(row))
        return False

    return build(bottom)


def main():
    data = sys.stdin.read().split()
    print("YES" if can_top(data[0], data[2:]) else "NO")


main()
