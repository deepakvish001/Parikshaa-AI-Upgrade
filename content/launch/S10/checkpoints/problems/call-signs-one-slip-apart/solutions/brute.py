import sys


def linked(a, b):
    if a == b:
        return False
    if len(a) == len(b):
        wrong = [i for i in range(len(a)) if a[i] != b[i]]
        if len(wrong) == 1:
            return True
        if len(wrong) == 2:
            i, j = wrong
            return j == i + 1 and a[i] == b[j] and a[j] == b[i]
        return False
    if len(a) < len(b):
        a, b = b, a
    for i in range(len(a)):
        if a[:i] + a[i + 1:] == b:
            return True
    return False


def main():
    data = sys.stdin.read().split()
    signs = data[1:]
    total = 0
    for i in range(len(signs)):
        for j in range(i):
            if linked(signs[i], signs[j]):
                total += 1
    print(total)


main()
