import sys


def main():
    data = sys.stdin.read().split()
    for q in range(int(data[0])):
        s, S = data[1 + 2 * q], int(data[2 + 2 * q])
        n = len(s)
        answer = "-1"
        for p in itertools.permutations(range(n)):
            if all((p[i] > i) if s[i] == "+" else (p[i] < i) for i in range(n)):
                if sum(abs(p[i] - i) for i in range(n)) == S:
                    answer = " ".join(str(x + 1) for x in p)
                    break
        print(answer)


import itertools

main()
