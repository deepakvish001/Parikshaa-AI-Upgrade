import sys


def main():
    lines = sys.stdin.read().split("\n")
    for row in lines[1:1 + int(lines[0])]:
        t = row.split()
        k = int(t[0])
        if k == 1:
            v = int(t[1]) + 1
            print(v, v)
        elif k in (2, 3, 7):
            print(int(t[1]) * 10)
        elif k == 4:
            print(int(t[1]) * 500)
        elif k == 5:
            print("ABCDEFGHIJKLMNOPQRSTUVWXYZ".index(t[1]) + 1)
        elif k == 6:
            print((ord(t[1]) + 1) * 10)
        elif k == 8:
            print(len(t[1]))
        elif k == 9:
            print(len(t[1]) * int(t[2]))
        elif k == 10:
            print(int(t[1]) + 2)
        else:
            print(int(t[1]) + int(t[2]))


main()
