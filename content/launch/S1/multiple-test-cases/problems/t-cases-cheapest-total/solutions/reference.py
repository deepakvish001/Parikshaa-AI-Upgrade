import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])                              # viz: read-t
    for i in range(t):
        n = int(data[1 + 3 * i])
        a = int(data[2 + 3 * i])
        b = int(data[3 + 3 * i])                  # viz: read-case
        pack = min(b, 3 * a)                      # viz: pack
        cost = (n // 3) * pack + (n % 3) * a
        print(cost)                               # viz: answer


main()
