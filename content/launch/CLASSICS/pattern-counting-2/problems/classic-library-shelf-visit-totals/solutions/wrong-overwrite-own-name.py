import sys


def visit_totals(n, visits, names):
    # Return a list of (total, name), sorted by name.
    total = {}
    for i in range(n):
        name = names[i]
        for end in range(1, len(name) + 1):
            if end == len(name) or name[end] == ".":
                prefix = name[:end]
                total[prefix] = visits[i] if end == len(name) else total.get(prefix, 0) + visits[i]
    return [(total[key], key) for key in sorted(total)]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    visits = [int(x) for x in data[1::2]]
    names = data[2::2]
    for value, name in visit_totals(n, visits, names):
        print(value, name)


main()
