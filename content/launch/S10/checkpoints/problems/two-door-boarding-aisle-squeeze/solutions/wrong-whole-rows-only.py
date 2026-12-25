import sys


def main():
    data = sys.stdin.read().split()
    m, N = int(data[0]), int(data[1])
    front, rear = [], []
    for i in range(m):
        door, t, a = data[2 + 3 * i], int(data[3 + 3 * i]), int(data[4 + 3 * i])
        (front if door == "F" else rear).append((t, a))
    total = 0
    for t1, a in front:
        for t2, b in rear:
            if (N + 1 + t2 - t1) % 2:
                continue
            tick = max(2 * t1, 2 * t2)
            end = min(2 * (t1 + a), 2 * (t2 + N + 1 - b))
            while tick <= end:
                if tick - 2 * t1 == 2 * (N + 1) - (tick - 2 * t2):
                    total += 1
                    break
                tick += 1
    print(total)


main()
