import sys


def main():
    data = sys.stdin.read().split()
    stall = []
    for i in range(int(data[0])):
        kind = data[1 + 2 * i]
        w = int(data[2 + 2 * i])
        if kind == "1":
            stall.append(w)
            print(len(stall))
        else:
            sold = "no"
            if w in stall:
                stall.remove(w)
                sold = "yes"
            print(sold, len(stall), stall.count(w))


main()
