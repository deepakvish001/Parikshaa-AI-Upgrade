import sys


def main():
    words = sys.stdin.read().split()
    n, q = int(words[0]), int(words[1])
    pairs = []
    for i in range(n):
        pairs.append((words[2 + 2 * i], words[3 + 2 * i]))
    for j in range(q):
        asked = words[2 + 2 * n + j]
        answer = "-1"
        for who, got in pairs:
            if who == asked:
                answer = got
        print(answer)
    print(len(pairs))


main()
