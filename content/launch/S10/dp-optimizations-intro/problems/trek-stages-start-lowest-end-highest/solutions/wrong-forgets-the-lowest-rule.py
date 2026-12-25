import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    h = data[1:]
    ways = [1]
    total = [0, 1]
    higher = []
    for i in range(len(h)):
        while higher and h[higher[-1]] <= h[i]:
            higher.pop()
        first = higher[-1] + 1 if higher else 0
        ways.append((total[i + 1] - total[first]) % 1000000007)
        total.append(total[-1] + ways[-1])
        higher.append(i)
    print(ways[-1])


main()
