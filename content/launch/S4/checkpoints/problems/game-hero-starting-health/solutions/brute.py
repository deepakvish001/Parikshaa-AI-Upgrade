import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, goal = data[0], data[1]
    change = data[2:]
    start = 1
    while True:
        health = start
        alive = True
        for c in change:
            health += c
            if health < 1:
                alive = False
                break
        if alive and health >= goal:
            break
        start += 1
    print(start)


main()
