import sys


def main():
    data = sys.stdin.read().split()
    n, hidden = int(data[0]), data[1]
    questions = 0
    found = []
    for box in range(n):
        questions += 1
        if questions > 256:
            print("Too many questions")
            return
        found.append(str([hidden[box]].count("1")))
    print("".join(found))


main()
