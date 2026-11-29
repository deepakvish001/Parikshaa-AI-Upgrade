import sys

LIMIT = 10 ** 8


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    total = 0                                      # viz: start
    for i in range(t):
        n = int(data[1 + i])
        total = total + n * n                      # viz: add
    verdict = "YES" if total <= LIMIT else "NO"    # viz: verdict
    sys.stdout.write(str(total) + "\n" + verdict + "\n")


main()
