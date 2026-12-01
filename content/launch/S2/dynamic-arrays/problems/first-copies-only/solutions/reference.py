import sys

MAX_TOKEN = 1000000


def first_copies(v):
    # A NEW list with the first copy of each token, in the order they first appear.
    # seen[x] is True once token x is in the answer. Boxes 0..MAX_TOKEN, so box 10^6 exists.
    seen = [False] * (MAX_TOKEN + 1)
    firsts = []
    for i in range(len(v)):
        x = v[i]
        if seen[x]:
            continue  # viz: repeat
        seen[x] = True
        firsts.append(x)  # viz: first
    return firsts


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    v = [int(t) for t in data[1:1 + n]]
    firsts = first_copies(v)
    sys.stdout.write(str(len(firsts)) + "\n" + " ".join(map(str, firsts)) + "\n")


main()
