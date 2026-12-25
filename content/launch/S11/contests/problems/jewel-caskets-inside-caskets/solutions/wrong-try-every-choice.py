import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c = data[0], data[1]
    box = [sorted(data[2 + 3 * i:5 + 3 * i]) for i in range(n)]
    free = [c] * n

    def best(i):
        if i == n:
            return 0
        answer = 1 + best(i + 1)
        for j in range(n):
            if free[j] and box[i][0] < box[j][0] and box[i][1] < box[j][1] and box[i][2] < box[j][2]:
                free[j] -= 1
                answer = min(answer, best(i + 1))
                free[j] += 1
        return answer

    print(best(0))


main()
