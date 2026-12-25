import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    words = data[2:2 + n]
    rest = data[2 + n:]
    for i in range(q):
        start, ending = rest[2 * i], rest[2 * i + 1]
        found = -1
        for k in range(n - 1, -1, -1):
            if words[k].startswith(start) and words[k].endswith(ending):
                found = k
                break
        print(found)


main()
