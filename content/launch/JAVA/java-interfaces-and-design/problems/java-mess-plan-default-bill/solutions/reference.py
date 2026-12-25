import sys


def main():
    words = sys.stdin.read().split()
    n, rate = int(words[0]), int(words[1])
    total = 0
    for i in range(n):
        kind, meals = words[2 + 2 * i], int(words[3 + 2 * i])
        if kind == "S":
            money = meals * rate // 2
        else:
            money = rate * (meals if meals > 10 else 10)
        total += money
        print(money)
    print(total)


main()
