import sys


def smallest_board(k, a):
    # Return the smallest OR of the k team codes.
    answer = 0
    for value in a:
        answer |= value
    for bit in range(answer.bit_length() - 1, -1, -1):
        limit = answer & ~(1 << bit)  # viz: try
        code = places = 0
        for value in a:
            code ^= value
            if code <= limit:
                places += 1
                code = 0
        if places >= k and code <= limit:
            answer = limit
        lit = answer  # viz: keep
    return answer


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    print(smallest_board(k, a))


main()
