import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    packs = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    wanted = 0
    for j in range(q):
        wanted += int(data[2 + 2 * n + j])
        seen = 0
        answer = -1
        for c, e in packs:
            seen += c
            if seen >= wanted:
                answer = e
                break
        print(answer)


main()
