import sys


def from_back(ahead, x, k):
    # ahead[i] is the student in front of student i (ahead[0] is not used). Return the number, or -1.
    behind = [0] * len(ahead)
    for i in range(1, len(ahead)):
        if ahead[i]:
            behind[ahead[i]] = i
    at = x
    holds = True
    while holds:
        holds = False
        for i in range(1, len(ahead)):
            if ahead[i] == at:
                at = i
                holds = True
                break
    steps = k - 1
    while steps and at:
        at = ahead[at]  # viz: front
        steps -= 1
    return at if at else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(from_back([0] + data[3:], data[1], data[2]))


main()
