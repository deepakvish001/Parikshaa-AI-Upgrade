import sys


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), int(data[1])
    d = [int(x) for x in data[2:2 + n]]
    c = 0
    while True:
        shelf = []
        good = True
        for day in range(n):
            shelf.append([day, c])
            shelf = [b for b in shelf if day - b[0] < s]
            want = d[day]
            for b in shelf:
                take = min(want, b[1])
                b[1] -= take
                want -= take
            if want > 0:
                good = False
                break
        if good:
            print(c)
            return
        c += 1


main()
