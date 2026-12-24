import sys


def main():
    data = sys.stdin.read().split()
    n, state, q = int(data[0]), int(data[1]), int(data[2])
    diary = []
    left = n

    def read(p):
        for i in range(len(diary) - 1, -1, -1):
            if diary[i][0] == p:
                return diary[i][1]
        return p + 1

    for op in data[3:]:
        if op == "R":
            diary.clear()
            left = n
            continue
        state = state * 48271 % 2147483647
        p = state % left
        print(read(p))
        diary.append((p, read(left - 1)))
        left -= 1
        if left == 0:
            diary.clear()
            left = n


main()
