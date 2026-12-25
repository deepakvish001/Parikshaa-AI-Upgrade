import sys


def pawn_row(n, k):
    # Return the row as a string, or "-1".
    if k == n:
        return "0" * (n // 2) + "1" * (n // 2)
    if k < 8:
        return "-1"
    if k == 9 and n % 6 == 0:
        return "001011100101110010"[:n] if n <= 18 else "-1"
    if k == 8:
        front, block, back = "", "011001", ""
    elif k == 9:
        front, block, back = "", "001011", "1"
    elif k == 10 and n % 6 == 4 and n < 0:
        front, block, back = "", "010110", "10"
    else:
        more_ones = (0, 1, 2, 1, 2, 1)[(n - k + 6) % 6]
        p = (k - 6 - more_ones) // 2
        front, block, back = "0" * p + "1" * (p + more_ones), "001011", ""
    length = n - len(front) - len(back)
    return front + (block * (length // 6 + 1))[:length] + back


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    wall = []
    for i in range(data[0]):
        n, k = data[2 * i + 1], data[2 * i + 2]
        row = pawn_row(n, k)
        wall.append(row)  # viz: order
    print("\n".join(wall))


main()
