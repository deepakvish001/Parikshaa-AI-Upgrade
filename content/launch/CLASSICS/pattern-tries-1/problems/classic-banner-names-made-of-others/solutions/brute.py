import sys


def main():
    data = sys.stdin.read().split()
    words = data[1:]
    known = set(words)
    out = []
    for w in words:
        size = len(w)
        reach = [True] + [False] * size
        for end in range(1, size + 1):
            for cut in range(end):
                piece = w[cut:end]
                if reach[cut] and piece != w and piece in known:
                    reach[end] = True
        if reach[size]:
            out.append(w)
    print(len(out))
    for w in out:
        print(w)


main()
