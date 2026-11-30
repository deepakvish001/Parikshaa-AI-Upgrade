import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    count = 0
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            a = i
            b = j
            while b != 0:
                r = a % b
                a = b
                b = r
            if a == 1:
                count += 1                   # viz: coprime
    print(count)                             # viz: print


main()
