import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    q, limit = data[0], data[1]
    for i in range(q):
        clothes, cut = data[2 + 2 * i], data[3 + 2 * i]
        if cut == 1:
            word = "power cut"
        elif clothes > limit:
            word = "overload"
        else:
            word = "time " + str(10 + 2 * clothes)
        print(word, "meter=0 door=open")


main()
