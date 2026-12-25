import sys


def find_stations(board, names):
    n = len(board)
    named = [n] * (n + 1)
    for i in range(n - 1, -1, -1):
        named[i] = i if board[i] else named[i + 1]
    answer = []
    for name in names:
        low, high, where = 0, n - 1, -1
        while low <= high:
            mid = (low + high) // 2
            line = mid
            while line <= high and not board[line]:
                line += 1
            if line > high:
                high = mid - 1  # viz: blank
            elif board[line] == name:
                where = line
                break
            elif board[line] < name:
                low = line + 1  # viz: below
            else:
                high = mid - 1  # viz: above
        answer.append(where)  # viz: done
    return answer


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    board = ["" if w == "-" else w for w in data[2:2 + n]]
    print(*find_stations(board, data[2 + n:2 + n + q]))


main()
