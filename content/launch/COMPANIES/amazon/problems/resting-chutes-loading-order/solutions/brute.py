import sys


def main():
    lines = sys.stdin.read().split("\n")
    q, c = map(int, lines[0].split())
    chutes = [list(map(int, lines[i + 1].split()))[1:] for i in range(q)]
    free = [1] * q
    left = sum(len(x) for x in chutes)
    minute = 0
    order = []
    while left:
        minute += 1
        pick = -1
        for i in range(q):
            if chutes[i] and free[i] <= minute:
                if pick < 0 or chutes[i][0] > chutes[pick][0]:
                    pick = i
        if pick >= 0:
            chutes[pick].pop(0)
            free[pick] = minute + c + 1
            order.append(pick + 1)
            left -= 1
    print(minute)
    print(*order)


main()
