import sys


def main():
    data = sys.stdin.read().split()
    w = int(data[0])
    words = data[2 : 2 + w]
    answer = []
    for puzzle in data[2 + w :]:
        allowed = set(puzzle)
        answer.append(sum(1 for word in words if puzzle[0] in word and set(word) <= allowed))
    print(*answer)


main()
