import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    text = ["", ""]
    seen = [set(), set()]
    for i in range(q):
        x = int(data[1 + 2 * i]) - 1
        text[x] += data[2 + 2 * i]
        for a in range(len(text[x])):
            seen[x].add(text[x][a:])
        print(len(seen[0] & seen[1]))


main()
