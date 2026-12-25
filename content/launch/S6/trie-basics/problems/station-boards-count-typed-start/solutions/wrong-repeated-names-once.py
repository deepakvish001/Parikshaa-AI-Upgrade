import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    names = set(data[2:2 + n])
    for word in data[2 + n:]:
        count = 0
        for name in names:
            if name[:len(word)] == word:
                count += 1
        print(count)


main()
