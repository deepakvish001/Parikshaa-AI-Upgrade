import sys


def hopeful_visits(marks, c):
    k, rounds = len(marks), len(marks[0])
    history = []
    for t in range(1, rounds + 1):
        if t <= k:
            pick = t - 1
        else:
            got = [[] for _ in range(k)]
            for a, mark in history:
                got[a].append(mark)
            score = [sum(g) / len(g) + c * math.sqrt(math.log(t) / len(g)) for g in got]
            top = max(score)
            pick = 0
            while score[pick] < top - 1e-9:
                pick += 1
        before = sum(1 for a, _ in history if a == pick)
        history.append((pick, marks[pick][before]))
    stay = max(sum(row) for row in marks)
    return [a for a, _ in history], stay - sum(m for _, m in history)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, rounds, c = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        marks = []
        for _ in range(k):
            marks.append([int(x) for x in data[at:at + rounds]])
            at += rounds
        picks, regret = hopeful_visits(marks, c)
        print(" ".join(str(p + 1) for p in picks))
        print(regret)


import math
main()
