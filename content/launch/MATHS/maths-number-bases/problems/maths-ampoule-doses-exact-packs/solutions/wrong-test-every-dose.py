import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    sizes = [1, 2]
    while sizes[-1] <= 10**15:
        sizes.append(sizes[-1] + sizes[-2])
    sizes.reverse()
    for q in range(data[0]):
        low, r, k = data[1 + 3 * q:4 + 3 * q]
        answer = 0
        for d in range(low, r + 1):
            used = 0
            for s in sizes:
                if s <= d:
                    d -= s
                    used += 1
            answer += used == k
        print(answer)


main()
