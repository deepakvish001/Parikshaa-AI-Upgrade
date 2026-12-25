import sys


def main():
    lines = sys.stdin.read().split("\n")
    rule = "sum"
    for text in lines[1:int(lines[0]) + 1]:
        w = text.split()
        if w[0] == "use":
            rule = w[1]
            continue
        points = [int(x) for x in w[2:]]
        ordered = sorted(points)
        if rule == "sum":
            score = sum(ordered)
        elif rule == "drop":
            score = sum(ordered[1:])
        else:
            score = sum(ordered) + ordered[-1]
        print(score, points[0])


main()
