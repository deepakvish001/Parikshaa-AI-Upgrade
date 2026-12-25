import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    places = [(data[2 + 2 * i], int(data[3 + 2 * i])) for i in range(n)]
    result = []
    for name, score in places:
        answer = -1
        for length in range(len(name) + 1):
            prefix = name[:length]
            better = 0
            for other, value in places:
                if other.startswith(prefix) and (value > score or (value == score and other < name)):
                    better += 1
            if better < k:
                answer = length
                break
        result.append(answer)
    print(*result)


main()
