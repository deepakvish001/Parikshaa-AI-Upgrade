import sys


def main():
    data = sys.stdin.read().split()
    n, E, B = int(data[0]), int(data[1]), int(data[2])
    w = [int(x) for x in data[3:3 + n]]
    v = [int(x) for x in data[3 + n:3 + 2 * n]] + [0]
    f0 = [0] * (n + 2)
    f1 = [0] * (n + 2)
    for i in range(1, n + 2):
        a = b = 10**18
        effort = 0
        j = i - 1
        while j >= 0:
            if effort > B:
                break
            if effort <= E:
                a = min(a, f0[j])
                b = min(b, f1[j])
            b = min(b, f0[j])
            if j:
                effort += w[j - 1]
            j -= 1
        f0[i] = v[i - 1] + a
        f1[i] = v[i - 1] + b
    print(sum(v) - f1[n + 1])


main()
