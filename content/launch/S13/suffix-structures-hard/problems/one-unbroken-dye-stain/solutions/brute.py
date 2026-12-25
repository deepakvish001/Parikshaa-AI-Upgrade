import sys


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), data[1]
    answer = 0
    for i in range(n):
        for j in range(i + 1, n + 1):
            t = s[i:j]
            if s.find(t) != i:
                continue
            stain = [" "] * n
            for a in range(n - len(t) + 1):
                if s.startswith(t, a):
                    stain[a:a + len(t)] = ["x"] * len(t)
            answer += len("".join(stain).split()) == 1
    print(answer)


main()
