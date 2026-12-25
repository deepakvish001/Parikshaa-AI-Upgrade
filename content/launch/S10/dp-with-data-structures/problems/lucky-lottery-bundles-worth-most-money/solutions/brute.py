import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    x = [int(t) for t in data[2:n + 2]]
    v = [int(t) for t in data[n + 2:2 * n + 2]]

    def best(start):
        if start == n:
            return 0
        answer = best(start + 1)
        value, money = 0, 0
        for end in range(start, n):
            value ^= x[end]
            money += v[end]
            if value >= k:
                answer = max(answer, money + best(end + 1))
        return answer

    print(best(0))


main()
