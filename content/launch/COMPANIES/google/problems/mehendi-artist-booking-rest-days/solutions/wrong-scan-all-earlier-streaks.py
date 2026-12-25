import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    pay = [int(x) for x in data[1:]]
    one = [0] * n
    two = [0] * n
    for i in range(n):
        before = 0
        for j in range(i - 1):
            if one[j] > before:
                before = one[j]
            if j < i - 2 and two[j] > before:
                before = two[j]
        one[i] = before + pay[i]
        if i:
            before = 0
            for j in range(i - 2):
                if one[j] > before:
                    before = one[j]
                if j < i - 3 and two[j] > before:
                    before = two[j]
            two[i] = before + pay[i - 1] + pay[i]
    print(max(one + two))


main()
