import sys


def move_depots(stalls, owner, depots):
    answer = []
    for j, old in enumerate(depots):
        mine = [p for p, o in zip(stalls, owner) if o == j]
        if mine:
            answer.append([sum(col) / len(mine) for col in zip(*mine)])
        else:
            answer.append(old)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, k, d = data[at:at + 3]
        at += 3
        stalls = [data[at + i * d:at + i * d + d] for i in range(n)]
        at += n * d
        owner = data[at:at + n]
        at += n
        depots = [data[at + i * d:at + i * d + d] for i in range(k)]
        at += k * d
        for row in move_depots(stalls, owner, depots):
            print(" ".join("%.6f" % v for v in row))


main()
