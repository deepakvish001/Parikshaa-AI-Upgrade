import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    c = [int(x) for x in data[1:1 + n]]
    # w = how many entries are kept so far; the kept entries are c[0..w-1]
    w = 0
    dropped = 0
    for i in range(n):
        # keep c[i] unless the 2 entries written just before are already this card
        if w < 2 or c[i] != c[w - 2]:
            c[w] = c[i]
            w += 1   # viz: keep
        else:
            dropped += 1   # viz: drop
    sys.stdout.write(str(w) + "\n" + " ".join(map(str, c[:w])) + "\n")


main()
