import sys


def main():
    data = sys.stdin.read().split()
    x, y, z = int(data[0]), int(data[1]), int(data[2])
    s = data[3]
    total = 0
    for i in range(len(s)):
        b = c = r = 0
        for j in range(i, len(s)):
            if s[j] == "B":
                b += 1
            elif s[j] == "S":
                c += 1
            else:
                r += 1
            if y * b == x * c and z * c == y * r:
                total += 1
    print(total)


main()
