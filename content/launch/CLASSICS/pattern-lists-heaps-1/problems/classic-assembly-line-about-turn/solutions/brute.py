import sys


def main():
    data = sys.stdin.read().split()
    rolls = data[1:]
    turned = []
    for i in range(len(rolls) - 1, -1, -1):
        turned.append(rolls[i])
    print(" ".join(turned))
    print(" ".join(rolls))


main()
