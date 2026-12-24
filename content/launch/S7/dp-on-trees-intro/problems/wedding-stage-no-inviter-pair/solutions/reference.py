import sys


def best_stage(n, inviter, joy):
    # inviter[i] for i = 2..n, joy[i] for i = 1..n.
    sit = joy[:]
    stand = [0] * (n + 1)
    for g in range(n, 1, -1):
        p = inviter[g]
        sit[p] += stand[g]
        stand[p] += max(sit[g], stand[g])  # viz: merge
    return max(sit[1], stand[1])


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    joy = [0] + data[1:1 + n]
    inviter = [0, 0] + data[1 + n:]
    print(best_stage(n, inviter, joy))


main()
