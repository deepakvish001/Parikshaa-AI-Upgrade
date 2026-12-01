import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    paper = [x.decode() for x in data[1:1 + n]]
    m = int(data[1 + n])
    head = [x.decode() for x in data[2 + n:2 + n + m]]
    # How many copies of each word we can still cut out of the newspaper.
    have = {}
    for w in paper:
        have[w] = have.get(w, 0) + 1  # viz: stock
    # Cut the headline words in order; the first word with no copy left is the missing one.
    for w in head:
        left = have.get(w, 0)
        if left == 0:
            missing = w  # viz: short
            sys.stdout.write(f"NO {missing}\n")
            return
        have[w] = left - 1  # viz: use
    sys.stdout.write("YES\n")


main()
