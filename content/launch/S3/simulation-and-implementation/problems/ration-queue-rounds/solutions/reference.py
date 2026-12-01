import sys

order = []      # people in the order they finish


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    finish = []
    for i in range(n):
        v = (a[i] + k - 1) // k                                                # viz: visits
        finish.append((v, i + 1))
    finish.sort()       # by round; inside a round, by place in the first queue
    for v, who in finish:
        order.append(who)                                                      # viz: finish
    sys.stdout.write(" ".join(map(str, order)) + "\n")


main()
