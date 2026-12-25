import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, money, target = data[:3]
    need = data[3::2]
    level = {(money, tuple(data[4::2]))}
    steps = 0
    while level:
        if any(state[0] >= target for state in level):
            print(steps)
            return
        nxt = set()
        for have, pays in level:
            for i in range(n):
                if pays[i] > 0 and need[i] <= have:
                    rest = pays[:i] + (pays[i] // 2,) + pays[i + 1:]
                    nxt.add((have + pays[i], rest))
        level = nxt
        steps += 1
    print(-1)


main()
