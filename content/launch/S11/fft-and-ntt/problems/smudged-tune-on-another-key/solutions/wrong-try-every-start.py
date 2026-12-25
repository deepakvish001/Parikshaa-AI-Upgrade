import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    song = data[2:2 + n]
    tune = data[2 + n:]
    out = []
    for s in range(n - m + 1):
        shift = None
        for j in range(m):
            a, b = song[s + j], tune[j]
            if a and b:
                if shift is None:
                    shift = a - b
                elif a - b != shift:
                    break
        else:
            out.append(s + 1)
    print(len(out))
    if out:
        print(*out)


main()
