import sys


def leaf_table(truth, guess):
    boxes = {"right_healthy": 0, "false_alarm": 0, "missed": 0, "caught": 0}
    for real, said in zip(truth, guess):
        if real == 1:
            boxes["caught" if said == 1 else "missed"] += 1
        else:
            boxes["false_alarm" if said == 1 else "right_healthy"] += 1
    return [[boxes["right_healthy"], boxes["false_alarm"]], [boxes["missed"], boxes["caught"]]]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        truth = [int(x) for x in data[at:at + n]]
        at += n
        guess = [int(x) for x in data[at:at + n]]
        at += n
        for row in leaf_table(truth, guess):
            print(row[0], row[1])


main()
