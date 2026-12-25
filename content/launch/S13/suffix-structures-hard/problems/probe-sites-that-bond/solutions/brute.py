import sys


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), data[1]
    a = [int(x) for x in data[2:]]
    answer = 0
    for i in range(n):
        for j in range(i + 1, n):
            same = 0
            while j + same < n and s[i + same] == s[j + same]:
                same += 1
            answer += same >= a[i] + a[j]
    print(answer)


main()
