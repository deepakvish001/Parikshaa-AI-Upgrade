import sys


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    radios = sorted((int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n))
    total = 0
    for j in range(n):
        at, reach = radios[j]
        i = j - 1
        while i >= 0:
            gap = at - radios[i][0]
            if gap > reach:
                break
            if gap >= d and gap <= radios[i][1]:
                total += 1
            i -= 1
    print(total)


main()
