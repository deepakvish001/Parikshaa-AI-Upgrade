import sys


def main():
    a, b, d = sys.stdin.read().split()
    d = int(d)
    used = -1
    count = 0
    for i, x in enumerate(a):
        for j in range(max(used + 1, i - d), min(len(b), i + d + 1)):
            if b[j] == x:
                used = j
                count += 1
                break
    print(count)


main()
