import sys

MAX_TOKEN = 1000000


def first_copies(v):
    # Return a NEW list with the first copy of each token, in the order they first appear.
    # Tip: a list seen of MAX_TOKEN + 1 booleans tells you if a token is already in the answer.
    firsts = []
    # TODO: your code here
    return firsts


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    v = [int(t) for t in data[1:1 + n]]
    firsts = first_copies(v)
    sys.stdout.write(str(len(firsts)) + "\n" + " ".join(map(str, firsts)) + "\n")


main()
