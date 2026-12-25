import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, m, d = data[:3]
    rule = data[3 : 3 + k]
    code = [0] + data[3 + k : 3 + 2 * k]
    fixed = {}
    for i in range(m):
        fixed[data[3 + 2 * k + 2 * i]] = data[4 + 2 * k + 2 * i]
    for day in range(k + 1, d + 1):
        total = 0
        for back in range(1, k + 1):
            total += rule[back - 1] * code[day - back]
        code.append(fixed.get(day, total % 998244353))
    print(code[d])


main()
