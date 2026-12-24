import sys


def main():
    data = sys.stdin.read().split()
    names = data[1::2]
    tickets = [int(x) for x in data[2::2]]
    answer = []
    for i, name in enumerate(names):
        found = -1
        for size in range(len(name) + 1):
            best = None
            for other, sold in zip(names, tickets):
                if other[:size] == name[:size]:
                    if best is None or (-sold, other) < best:
                        best = (-sold, other)
            if best[1] == name:
                found = size
                break
        answer.append(found)
    print(*answer)


main()
