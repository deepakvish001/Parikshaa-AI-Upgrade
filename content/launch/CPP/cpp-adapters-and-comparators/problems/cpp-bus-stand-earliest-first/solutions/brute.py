import sys


def main():
    data = sys.stdin.read().split()
    boards = [[], []]
    i = 1
    for _ in range(int(data[0])):
        kind, g = int(data[i]), int(data[i + 1]) - 1
        i += 2
        b = boards[g]
        if kind == 1:
            b.append(int(data[i]))
            i += 1
        elif kind == 2:
            if b:
                m = min(b)
                b.remove(m)
                print(m)
            else:
                print(-1)
        else:
            print(min(b) if b else -1, len(b))


main()
