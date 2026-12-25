import sys


def main():
    names = sys.stdin.read().split()[1:]
    answer = []
    for i, name in enumerate(names):
        for size in range(1, len(name) + 1):
            tag = name[:size]
            clear = True
            for j, other in enumerate(names):
                if j == i + 1 and other[:size] == tag:
                    clear = False
                    break
            if clear:
                break
        answer.append(size)
    print(*answer)


main()
