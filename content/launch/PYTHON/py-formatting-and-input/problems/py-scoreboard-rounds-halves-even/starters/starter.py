import sys

def scoreboard(scores):
    # TODO: your code here
    return [], 0


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    shown, differ = scoreboard(data[1:1 + n])
    for avg, ten in shown:
        print(avg, ten)
    print(differ)


main()
