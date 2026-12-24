import sys


def main():
    data = iter(sys.stdin.read().split())
    n, q = int(next(data)), int(next(data))
    now = [0] * (n + 1)
    moves = []
    marks = []
    for _ in range(q):
        op = next(data)
        if op == "M":
            slider, level = int(next(data)), int(next(data))
            print(now[slider])
            now[slider] = level
            moves.append((slider, level))
        elif op == "S":
            print(len(marks))
            marks.append(len(moves))
        else:
            preset, slider = int(next(data)), int(next(data))
            found = 0
            for i in range(marks[preset]):
                if moves[i][0] == slider:
                    found = moves[i][1]
            print(found)


main()
