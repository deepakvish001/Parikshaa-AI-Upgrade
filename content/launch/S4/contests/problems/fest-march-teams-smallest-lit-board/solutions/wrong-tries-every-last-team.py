import sys


def smallest_board(k, a):
    # Return the smallest OR of the k team codes.
    answer = 0
    for value in a:
        answer |= value
    for bit in range(answer.bit_length() - 1, -1, -1):
        limit = answer & ~(1 << bit)  # viz: try
        most = [0] + [-1] * len(a)
        for end in range(1, len(a) + 1):
            code = 0
            for start in range(end - 1, -1, -1):
                code ^= a[start]
                if code & ~limit == 0 and most[start] >= 0:
                    most[end] = max(most[end], most[start] + 1)
        if most[-1] >= k:
            answer = limit
        lit = answer  # viz: keep
    return answer


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    print(smallest_board(k, a))


main()
