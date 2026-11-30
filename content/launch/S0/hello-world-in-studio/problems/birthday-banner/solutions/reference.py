import sys


def main():
    data = sys.stdin.read().split()
    name, age = data[0], int(data[1])          # viz: read
    print("Happy Birthday, " + name + "!")     # viz: wish
    print("You are " + str(age) + " today.")   # viz: age


main()
