import sys


hidden = ""
limit = 0
asked = 0


def ask(i, j):
    global asked
    asked += 1
    if asked > limit:
        print("Too many questions")
        sys.exit(0)
    return hidden[i - 1] == hidden[j - 1]


def majority_box(n, q):
    # Return a box of the more frequent colour, or 0. Use ask(i, j) at most q times.
    # TODO: your code here
    return 0


def main():
    global hidden, limit
    data = sys.stdin.read().split()
    n, limit, hidden = int(data[0]), int(data[1]), data[2]
    print(majority_box(n, limit))


main()
