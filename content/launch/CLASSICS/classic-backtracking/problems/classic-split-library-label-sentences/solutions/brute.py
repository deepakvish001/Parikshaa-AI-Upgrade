import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    words = set(data[2:])
    out = []

    def go(i, parts):
        if i == len(s):
            out.append(" ".join(parts))
            return
        for j in range(i + 1, len(s) + 1):
            if s[i:j] in words:
                go(j, parts + [s[i:j]])

    go(0, [])
    print(len(out))
    for line in sorted(out):
        print(line)


main()
