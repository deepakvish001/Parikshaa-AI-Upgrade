import sys


def chain(x):
    out = []
    while x:
        out.append(x)
        x //= 2
    return out[::-1]


def main():
    data = sys.stdin.read().split()
    for k in range(int(data[0])):
        a = chain(int(data[1 + 2 * k]))
        b = chain(int(data[2 + 2 * k]))
        same = 0
        while same < len(a) and same < len(b) and a[same] == b[same]:
            same += 1
        total = len(a) - same + len(b) - same
        if same < len(a) and same < len(b):
            total -= 1
        print(total)


main()
