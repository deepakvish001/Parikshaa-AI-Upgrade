import sys
from fractions import Fraction
from itertools import combinations


def row_of(run, k):
    on = [c == "1" for c in run]
    r = [1] + [int(x) for x in on]
    for i in range(k):
        for j in range(i + 1, k):
            r.append(int(on[i] and on[j]))
    return r


def add(basis, row):
    row = [Fraction(x) for x in row]
    for lead, b in basis:
        if row[lead] != 0:
            f = row[lead]
            row = [x - f * y for x, y in zip(row, b)]
    for lead, x in enumerate(row):
        if x != 0:
            return basis + [(lead, [y / x for y in row])]
    return basis


def rank(rows):
    basis = []
    for r in rows:
        basis = add(basis, r)
    return len(basis)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, m, a, b = [int(x) for x in data[at:at + 4]]
        runs = data[at + 4:at + 4 + m]
        at += 4 + m
        table = [row_of(r, k) for r in runs]
        p = len(table[0])
        cols = list(zip(*table))
        full = rank(table)
        small = []
        for size in range(1, full + 2):
            for s in combinations(range(p), size):
                have = set(s)
                if any(c <= have for c in small):
                    continue
                if rank([cols[j] for j in s]) < size:
                    small.append(have)
        group = list(range(p))
        for c in small:
            low = min(group[j] for j in c)
            old = {group[j] for j in c}
            group = [low if g in old else g for g in group]
        touched = set().union(*small) if small else set()
        names, labels = {}, []
        for j in range(p):
            if j not in touched:
                labels.append(0)
            else:
                labels.append(names.setdefault(group[j], len(names) + 1))
        print(p - full)
        print(*labels)
        pairs = [(i, j) for i in range(1, k + 1) for j in range(i + 1, k + 1)]
        where = a if b == 0 else 1 + k + pairs.index((a, b))
        target = [int(j == where) for j in range(p)]
        base = []
        for r in table:
            base = add(base, r)
        others = [row_of(format(x, "0%db" % k), k) for x in range(2 ** k)]
        others = [r for r in others if r not in table]

        def frees(basis, left, start):
            if len(add(basis, target)) == len(basis):
                return True
            if left == 0:
                return False
            return any(frees(add(basis, others[q]), left - 1, q + 1) for q in range(start, len(others)))

        extra = 0
        while not frees(base, extra, 0):
            extra += 1
        print(extra)


main()
