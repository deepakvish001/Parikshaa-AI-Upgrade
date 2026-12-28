import sys


SEATS = [{1: "new", 2: "old"}, {1: "old", 2: "new"}]


def report(first, second):
    new = old = seat = 0
    points = [0.0, 0.0]
    answers = [0, 0]
    for pair in zip(first, second):
        winners = []
        for r in (0, 1):
            v = pair[r]
            winners.append(SEATS[r].get(v, "none"))
            if v == -1:
                continue
            answers[r] += 1
            if v == 0:
                points[r] += 0.5
            elif winners[r] == "new":
                points[r] += 1
        if winners == ["new", "new"]:
            new += 1
        elif winners == ["old", "old"]:
            old += 1
        elif "none" not in winners:
            seat += 1
    if 0 in answers:
        return new, old, seat, -1.0, 0.0
    one, two = points[0] / answers[0], points[1] / answers[1]
    lean = (one - two) / 2
    return new, old, seat, one - lean, lean


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        judges, n = int(data[at]), int(data[at + 1])
        at += 2
        rows = []
        for _ in range(2 * judges):
            rows.append([int(x) for x in data[at:at + n]])
            at += n
        for j in range(judges):
            print("%d %d %d %.6f %.6f" % report(rows[j], rows[judges + j]))


main()
