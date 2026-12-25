import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    for p in data[2:]:
        size = len(p) + 1
        answer = 0
        for a in range(len(s) - size + 1):
            w = s[a:a + size]
            answer += any(w[:j] + w[j + 1:] == p for j in range(1, size - 1))
        print(answer)


main()
