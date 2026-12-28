import sys


def beats_missed(teacher, student):
    missed = 0
    for i in range(len(teacher)):
        if teacher[i] != student[i]:
            missed += 1
    return missed, missed / len(teacher)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        teacher = [int(x) for x in data[at:at + n]]
        at += n
        student = [int(x) for x in data[at:at + n]]
        at += n
        print("%d %.6f" % beats_missed(teacher, student))


main()
