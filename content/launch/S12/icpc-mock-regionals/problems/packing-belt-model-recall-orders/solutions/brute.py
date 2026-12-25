import sys


def main():
    data = sys.stdin.read().split()
    belt, made, answer = [], 0, []
    for i in range(int(data[0])):
        k, t = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        if k == 1:
            made += 1
            belt.append((made, t))
        elif k == 4:
            belt = [p for p in belt if p[1] != t]
        elif not belt:
            answer.append(-1)
        else:
            answer.append(belt.pop(0 if k == 2 else -1)[0])
    print(*answer, len(belt))


main()
