import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    k, q = data[0], data[1]
    c = data[2:2 + k]
    answer = []
    for m in data[2 + k:]:
        if len([x for x in c if x >= m]) < 2:
            answer.append(-1)
            continue
        small = [min(x, m - 1) for x in c]
        whole = sum(small)
        worst = 0
        for i in range(k):
            worst = max(worst, whole - small[i] + c[i])
        answer.append(worst + 1)
    print(*answer)


main()
