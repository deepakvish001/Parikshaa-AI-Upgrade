import sys


def blend_for_new_villages(trained, village, truth, said, said_new):
    judged = []
    for j in range(len(trained)):
        errors = [row[j] - y for v, y, row in zip(village, truth, said) if trained[j][v - 1] == 0]
        if errors:
            lean = sum(errors) / len(errors)
            judged.append((sum((e - lean) ** 2 for e in errors) / len(errors), j, lean))
    judged.sort()
    best = judged[:3]
    return [sum(row[j] - lean for _, j, lean in best) / len(best) for row in said_new]


def main():
    rows = [row.split() for row in sys.stdin.read().strip().split("\n")]
    at = 1
    for _ in range(int(rows[0][0])):
        _, _, g, k, n, m = map(int, rows[at])
        at += 1
        trained = [list(map(int, row)) for row in rows[at:at + k]]
        at += k
        old = rows[at:at + n]
        at += n
        new = [list(map(float, row[1:])) for row in rows[at:at + m]]
        at += m
        out = blend_for_new_villages(trained, [int(r[0]) for r in old], [float(r[1]) for r in old], [list(map(float, r[2:])) for r in old], new)
        print(" ".join("%.4f" % x for x in out))


main()
