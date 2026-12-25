import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    temp = data[1:]
    answer = []
    for i in range(len(temp)):
        gap = -1
        j = i - 1
        while j >= 0:
            if temp[j] == temp[i]:
                gap = i - j
                break
            j -= 1
        answer.append(gap)
    print(*answer)


main()
