import sys


def main():
    data = sys.stdin.read().split()
    versions = [data[0]]
    for i in range(int(data[1])):
        v, p, c = data[2 + 3 * i: 5 + 3 * i]
        chars = list(versions[int(v)])
        where = int(p)
        if where in range(-len(chars), len(chars)):
            chars[where] = c
        versions.append("".join(chars))
        print(versions[-1])
    print(versions[0])


main()
