import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    words = data[2:2 + n]
    rest = data[2 + n:]
    for i in range(q):
        start, ending = rest[2 * i], rest[2 * i + 1]
        fits = [k for k in range(n) if words[k][:len(start)] == start and words[k][-len(ending):] == ending]
        print(max(fits) if fits else -1)


main()
