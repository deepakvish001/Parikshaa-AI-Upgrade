import sys


def total_moves(n, c, k):
    # The first shelf has c slots. If n tumblers fit, nobody is ever moved.
    if n <= c:
        return 0  # viz: fits
    # A shelf change happens when tumbler number cap + 1 arrives, for cap = c, c + k, c + 2k, ...
    # It happens for every cap <= n - 1, so m = (n - 1 - c) // k + 1 changes.
    m = (n - 1 - c) // k + 1  # viz: count
    # The changes move c, c + k, ..., c + (m - 1)k tumblers: an arithmetic series.
    moves = m * c + k * m * (m - 1) // 2  # viz: total
    return moves


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        n, c, k = int(data[1 + 3 * q]), int(data[2 + 3 * q]), int(data[3 + 3 * q])
        out.append(str(total_moves(n, c, k)))
    sys.stdout.write("\n".join(out) + "\n")


main()
