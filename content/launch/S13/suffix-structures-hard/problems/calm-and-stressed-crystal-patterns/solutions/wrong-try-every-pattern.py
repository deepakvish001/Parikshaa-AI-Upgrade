import sys


def main():
    data = sys.stdin.read().split()
    n, limit, s = int(data[0]), int(data[1]), data[2]
    w = [int(x) for x in data[3:]]
    answer = 0
    for i in range(n):
        for j in range(i + 1, n + 1):
            t = s[i:j]
            if s.find(t) != i:
                continue
            verdicts = set()
            at = i
            while at >= 0:
                verdicts.add(sum(w[at:at + j - i]) <= limit)
                at = s.find(t, at + 1)
            answer += len(verdicts) == 2
    print(answer)


main()
