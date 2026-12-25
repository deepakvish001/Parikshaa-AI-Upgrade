import sys


def main():
    data = sys.stdin.read().split()
    seen = set()
    for rope in data[1:]:
        for i in range(len(rope)):
            for j in range(i + 1, len(rope) + 1):
                run = rope[i:j]
                seen.add(min(run, run[::-1]))
    print(len(seen))


main()
