import sys


def main():
    data = sys.stdin.read().split()
    modes = data[1]
    total = 0
    for i in range(len(modes)):
        upi = cash = 0
        for j in range(i, len(modes)):
            if modes[j] == "U":
                upi += 1
            elif modes[j] == "C":
                cash += 1
            if cash > 0 and upi == 2 * cash:
                total += 1
    print(total)


main()
