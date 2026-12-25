import sys


def after_arrows(n, arrows, questions):
    first = [0] * n
    for u, v in arrows:
        first[u - 1] |= 1 << (v - 1)

    def move(table, boards, memo):
        if boards not in memo:
            rest, result = boards, 0
            while rest:
                low = rest & -rest
                result |= table[low.bit_length() - 1]
                rest ^= low
            memo[boards] = result
        return memo[boards]

    levels = [first]
    for _ in range(59):
        table, memo = levels[-1], {}
        levels.append([move(table, row, memo) for row in table])
    memos = [{} for _ in levels]
    answers = []
    for s, k in questions:
        boards = 1 << (s - 1)
        if k > n * n:
            k = n * n + (k - n * n) % n
        for b in range(60):
            if k >> b & 1:
                boards = move(levels[b], boards, memos[b])  # viz: jump
        answers.append(bin(boards).count("1"))
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    split = 3 + 2 * m
    arrows = list(zip(data[3:split:2], data[4:split:2]))
    questions = list(zip(data[split:split + 2 * q:2], data[split + 1:split + 2 * q:2]))
    print(*after_arrows(n, arrows, questions), sep="\n")


main()
