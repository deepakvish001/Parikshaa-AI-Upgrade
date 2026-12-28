import sys


def overlap(a, b):
    wide = min(a[2], b[2]) - max(a[0], b[0])
    tall = min(a[3], b[3]) - max(a[1], b[1])
    if wide <= 0 or tall <= 0:
        return 0.0
    both = wide * tall
    return both / ((a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - both)


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1
    for _ in range(int(rows[0][0])):
        m, g, line = int(rows[at][0]), int(rows[at][1]), float(rows[at][2])
        real = [[int(v) for v in r] for r in rows[at + 1:at + 1 + m]]
        guess = [(-float(r[1]), i, int(r[0]), [int(v) for v in r[2:]]) for i, r in enumerate(rows[at + 1 + m:at + 1 + m + g])]
        at += 1 + m + g
        found = set()
        marks = []
        skipped = 0
        for _, _, photo, box in sorted(guess):
            best, who = -1.0, -1
            for j, r in enumerate(real):
                if r[0] == photo and overlap(box, r[1:5]) > best:
                    best, who = overlap(box, r[1:5]), j
            if who < 0 or best < line:
                marks.append(0)
            elif real[who][5]:
                skipped += 1
            elif who in found:
                marks.append(0)
            else:
                found.add(who)
                marks.append(1)
        count = sum(1 for r in real if not r[5])
        precision = [sum(marks[:r + 1]) / (r + 1) for r in range(len(marks))]
        total = sum(max(precision[r:]) for r in range(len(marks)) if marks[r])
        score = total / count if count else -1
        print("%.6f %d %d %d" % (score, sum(marks), len(marks) - sum(marks), skipped))


main()
