import sys


def main():
    events = sys.stdin.read().strip()
    court = {"W": [True] * 7, "L": [True] * 7}
    score = {"W": 0, "L": 0}
    for e in events:
        other = "L" if e == "W" else "W"
        court[other][court[other].index(True)] = False
        score[e] += 1
        if False in court[e]:
            court[e][court[e].index(False)] = True
        if not any(court[other]):
            score[e] += 2
            court[other] = [True] * 7
    print(score["W"], score["L"])


main()
