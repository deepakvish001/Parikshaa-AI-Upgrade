import sys


def main():
    words = iter(sys.stdin.read().split())
    n, q, low = int(next(words)), int(next(words)), int(next(words))
    sacks = [int(next(words)) for _ in range(n)]
    at = 0
    finished = False
    for _ in range(q):
        command = next(words)
        if command == "add":
            sacks.append(int(next(words)))
        elif command == "limit":
            low = int(next(words))
        else:
            answer = -1
            while not finished:
                if at >= len(sacks):
                    finished = True
                    break
                at += 1
                if sacks[at - 1] >= low:
                    answer = sacks[at - 1]
                    break
            print(answer)


main()
