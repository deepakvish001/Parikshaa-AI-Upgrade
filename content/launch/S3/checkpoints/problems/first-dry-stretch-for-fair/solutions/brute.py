import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, s = int(data[at]), int(data[at + 1]), data[at + 2]
        at += 3
        answer = -1
        for start in range(n - k + 1):
            if "R" not in s[start:start + k]:
                answer = start + 1
                break
        print(answer)


main()
