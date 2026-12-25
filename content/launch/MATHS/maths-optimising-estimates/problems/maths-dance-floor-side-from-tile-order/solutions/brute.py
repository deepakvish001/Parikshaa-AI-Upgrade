import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, k = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        answer = -1
        x = 1
        while x * x < n:
            if x * x + k * sum(map(int, str(x))) == n:
                answer = x
                break
            x += 1
        print(answer)


main()
