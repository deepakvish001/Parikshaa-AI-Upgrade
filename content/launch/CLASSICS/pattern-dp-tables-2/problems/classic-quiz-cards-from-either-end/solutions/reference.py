import sys


def best_score(cards, mult):
    # cards is the row from left to right, mult[i] belongs to turn i. Return the largest total.
    n, m = len(cards), len(mult)
    best = [0] * (m + 1)
    for turn in range(m - 1, -1, -1):
        k = mult[turn]
        for left in range(turn + 1):
            right = n - 1 - (turn - left)
            a = k * cards[left] + best[left + 1]
            b = k * cards[right] + best[left]
            best[left] = a if a > b else b  # viz: pick
    return best[0]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    print(best_score(data[2:2 + n], data[2 + n:2 + n + m]))


main()
