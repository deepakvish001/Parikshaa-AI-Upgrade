import sys

def scoreboard(scores):
    total = 0
    shown = []
    differ = 0
    for k, score in enumerate(scores, 1):
        total += score
        avg = round(total / k)
        shown.append((avg, (total + 5) // 10 * 10))
        if (2 * total + k) // (2 * k) != avg:
            differ += 1
    return shown, differ


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    shown, differ = scoreboard(data[1:1 + n])
    for avg, ten in shown:
        print(avg, ten)
    print(differ)


main()
