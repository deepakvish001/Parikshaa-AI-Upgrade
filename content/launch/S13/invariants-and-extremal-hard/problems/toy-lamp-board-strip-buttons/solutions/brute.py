import sys


def main():
    data = sys.stdin.read().split()
    R, C, a, b = map(int, data[:4])
    start = int("".join(data[4:]), 2)
    moves = []
    for i in range(R):
        for j in range(C):
            if j + a <= C:
                moves.append(sum(1 << (R * C - 1 - i * C - j - t) for t in range(a)))
            if i + b <= R:
                moves.append(sum(1 << (R * C - 1 - (i + t) * C - j) for t in range(b)))
    seen = {start}
    todo = [start]
    for board in todo:
        for move in moves:
            if board ^ move not in seen:
                seen.add(board ^ move)
                todo.append(board ^ move)
    print(min(bin(board).count("1") for board in seen))


main()
