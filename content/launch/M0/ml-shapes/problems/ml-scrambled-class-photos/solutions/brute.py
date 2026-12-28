import sys


def main():
    lines = [row.split() for row in sys.stdin.read().split("\n")]
    at = 1
    for _ in range(int(lines[0][0])):
        b, h, w, c = [int(x) for x in lines[at]]
        at += 1
        print(b, c, h, w)
        for p in range(b):
            for k in range(c):
                for i in range(h):
                    row = lines[at + p * h + i]
                    print(" ".join(row[j * c + k] for j in range(w)))
        at += b * h


main()
