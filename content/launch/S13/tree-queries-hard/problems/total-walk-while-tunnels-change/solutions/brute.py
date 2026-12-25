import sys


def solve(n, p, w, ops):
    miners, length = [0] * (n + 1), w[:]
    answers = []
    for op in ops:
        if op[0] == 1:
            miners[op[1]] += op[2]
        elif op[0] == 2:
            length[op[1]] = op[2]
        else:
            walk = 0
            for cave in range(1, n + 1):
                if miners[cave] > 0:
                    a, b, metres = cave, op[1], 0
                    while a != b:
                        if a < b:
                            a, b = b, a
                        metres += length[a]
                        a = p[a]
                    walk += metres * miners[cave]
            answers.append(walk)
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    w = [0, 0] + data[at:at + n - 1]
    at += n - 1
    need = (0, 3, 3, 2)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, solve(n, p, w, ops))))


main()
