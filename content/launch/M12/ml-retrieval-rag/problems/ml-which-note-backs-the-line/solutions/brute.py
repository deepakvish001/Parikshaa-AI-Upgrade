import sys
from itertools import combinations


def backs(weights, notes, words, chosen, need):
    total = covered = 0
    for w in words:
        total += weights[w]
        if any(w in notes[i] for i in chosen):
            covered += weights[w]
    return 100 * covered >= need * total


def check_answer(weights, notes, lines, cites, need):
    result, useful, all_cites, good_lines = [], 0, 0, 0
    for line, cited in zip(lines, cites):
        words = set(line)
        ok = backs(weights, notes, words, cited, need)
        good_lines += ok
        all_cites += len(cited)
        for i in cited:
            rest = [j for j in cited if j != i]
            if ok and (backs(weights, notes, words, [i], need) or not backs(weights, notes, words, rest, need)):
                useful += 1
        smallest = None
        for size in range(len(notes) + 1):
            for chosen in combinations(range(len(notes)), size):
                if backs(weights, notes, words, chosen, need):
                    smallest = list(chosen)
                    break
            if smallest is not None:
                break
        result.append((int(ok), smallest))
    return result, (useful / all_cites if all_cites else 0.0), good_lines / len(lines)


def main():
    rows = iter(sys.stdin.read().strip().split("\n"))
    row = lambda: [int(x) for x in next(rows).split()]
    for _ in range(row()[0]):
        v, m, r, need = row()
        weights = row()
        notes = [set(row()[1:]) for _ in range(m)]
        lines, cites = [], []
        for _ in range(r):
            lines.append(row()[1:])
            cites.append(row()[1:])
        result, precision, recall = check_answer(weights, notes, lines, cites, need)
        for ok, ids in result:
            if ids is None:
                print(ok, -1)
            else:
                print(ok, len(ids), *ids)
        print("%.6f %.6f" % (precision, recall))


main()
