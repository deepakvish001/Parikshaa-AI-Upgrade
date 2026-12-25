import sys


def main():
    data = sys.stdin.read().split()
    n, cap = int(data[0]), int(data[1])
    people = high = 0
    where = -1
    for number, word in enumerate(data[2:2 + n], 1):
        people += int(word)
        if people < 0:
            people = 0
        high = max(high, people)
        if people > cap:
            where = number
            break
    print(where, high)


main()
