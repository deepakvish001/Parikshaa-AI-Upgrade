import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        p, q, b = int(data[3 * i + 1]), int(data[3 * i + 2]), int(data[3 * i + 3])
        answer = -1
        value = p
        for n in range(61):
            if value % q == 0:
                answer = n
                break
            value *= b
        print(answer)


main()
