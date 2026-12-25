import sys


def cups_left(a):
    out, i = [], 0
    while i < len(a):
        j = i
        while j < len(a) and a[j] == a[i]:
            j += 1
        out += [a[i]] * ((j - i) % a[i])
        i = j
    return out


def main():
    data = sys.stdin.read().split()
    left = cups_left([int(x) for x in data[1:]])
    print(len(left))
    if left:
        print(*left)


main()
