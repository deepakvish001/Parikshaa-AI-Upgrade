import sys


def main():
    lines = sys.stdin.read().split("\n")
    pos = 1
    found = []
    for _ in range(int(lines[0])):
        trips = int(lines[pos])
        pos += 1
        for _ in range(trips):
            for word in lines[pos].split()[1:]:
                if word != "0":
                    found.append(int(word))
            pos += 1
    total = 0
    for x in found:
        total += x
    print(len(found), total)
    print(*found)


main()
