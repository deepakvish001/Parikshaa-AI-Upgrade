import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])                          # viz: read-t
    for i in range(1, t + 1):
        n = int(data[i])                      # viz: read-n
        rev = 0                               # fresh for every case
        while n > 0:
            rev = rev * 10 + n % 10           # viz: digit
            n //= 10
        print(rev)                            # viz: answer


main()
