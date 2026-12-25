import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    at = 2
    records = []
    for _ in range(n):
        records.append((data[at], int(data[at + 1])))
        at += 2

    def show(a, b):
        print("(" + str(a) + ", " + str(b) + ")")

    for _ in range(q):
        cmd, i = data[at], int(data[at + 1]) - 1
        at += 2
        if cmd == "show":
            show(*records[i])
        elif cmd == "flip":
            show(records[i][1], records[i][0])
        else:
            word = data[at]
            at += 1
            if cmd == "same":
                print("yes" if records[i] == records[int(word) - 1] else "no")
            elif cmd == "mix":
                show(records[i][0], records[int(word) - 1][1])
            elif cmd == "tag":
                show(records[i][0], word)
            else:
                records[i] = (records[i][0], int(word))
    show(*records[0])


main()
