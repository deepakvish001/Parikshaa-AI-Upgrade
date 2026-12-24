import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    apps = data[2:]
    best = 0
    for i in range(n):
        seen = set()
        repeats = 0
        for j in range(i, n):
            if apps[j] in seen:
                repeats += 1
            seen.add(apps[j])
            if repeats > k:
                break
            best = max(best, j - i + 1)
    print(best)


main()
