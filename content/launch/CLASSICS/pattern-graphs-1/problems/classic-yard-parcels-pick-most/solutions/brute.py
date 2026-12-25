import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    spots = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    seen = {}

    def best(left):
        if left in seen:
            return seen[left]
        answer = 0
        for i in range(n):
            if not left >> i & 1:
                continue
            for j in range(n):
                if j != i and left >> j & 1 and (spots[i][0] == spots[j][0] or spots[i][1] == spots[j][1]):
                    answer = max(answer, 1 + best(left & ~(1 << i)))
                    break
        seen[left] = answer
        return answer

    print(best((1 << n) - 1))


main()
