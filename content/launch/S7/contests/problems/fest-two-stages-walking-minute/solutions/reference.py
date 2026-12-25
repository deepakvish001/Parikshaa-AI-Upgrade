import sys


def most_fun(a, b):
    music, comedy = 0, 0
    for i in range(len(a)):
        music, comedy = max(music + a[i], comedy), max(comedy + b[i], music)  # viz: minute
    return max(music, comedy)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(most_fun(data[1:1 + n], data[1 + n:]))


main()
