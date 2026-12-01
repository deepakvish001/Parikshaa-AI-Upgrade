import sys

# Wrong greedy: send each student to the centre that is cheaper for them (ties to A), then, if one centre
# is over n, move the students who are cheapest at the other centre. It should move the students who lose
# the least by moving (the smallest |a - b|), not the ones with the smallest cost at the other centre.


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:4 * n + 1:2]]
    b = [int(x) for x in data[2:4 * n + 1:2]]
    m = 2 * n
    atA = [i for i in range(m) if a[i] <= b[i]]
    atB = [i for i in range(m) if a[i] > b[i]]
    if len(atA) > n:
        atA.sort(key=lambda i: b[i])
        extra = len(atA) - n
        atB += atA[:extra]
        atA = atA[extra:]
    elif len(atB) > n:
        atB.sort(key=lambda i: a[i])
        extra = len(atB) - n
        atA += atB[:extra]
        atB = atB[extra:]
    print(sum(a[i] for i in atA) + sum(b[i] for i in atB))


main()
