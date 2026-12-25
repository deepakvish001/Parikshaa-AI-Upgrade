import sys


def main():
    d = sys.stdin.read().split()
    i = 1
    seen = {}
    for _ in range(int(d[0])):
        c = int(d[i])
        for w in d[i + 1:i + 1 + c]:
            seen[w] = True
        i += 1 + c
    print(len(seen))
    print(" ".join(seen) if seen else "NONE")


main()
