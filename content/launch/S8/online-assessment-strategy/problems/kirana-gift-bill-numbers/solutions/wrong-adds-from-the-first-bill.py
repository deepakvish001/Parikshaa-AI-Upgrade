import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    bill = [int(x) for x in data[2:2 + n]]
    answers = []
    for t in data[2 + n:]:
        t = int(t)
        total, found = 0, -1
        for i in range(n):
            total += bill[i]
            if total >= t:
                found = i + 1
                break
        answers.append(found)
    print(*answers)


main()
