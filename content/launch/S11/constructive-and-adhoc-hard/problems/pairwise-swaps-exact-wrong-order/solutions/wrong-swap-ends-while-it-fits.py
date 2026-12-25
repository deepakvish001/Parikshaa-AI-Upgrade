import sys


def pair_swaps(n, K):
    # Return the row after disjoint exchanges with exactly K wrong pairs, or [] if impossible.
    most = n * (n - 1) // 2
    if K > most or (n % 2 == 1 and n >= 3 and K == most - 1):
        return []
    row = list(range(1, n + 1))
    l, r = 0, n - 1
    while K > 0:
        size = r - l + 1
        if size < 2:
            break
        if 2 * size - 3 <= K:
            row[l], row[r] = row[r], row[l]
            K -= 2 * size - 3
            l += 1
            r -= 1
            continue
        r -= 1
        continue
        if size == 4 and (K == 2 or K == 4):
            if K == 2:
                row[l], row[l + 1], row[l + 2], row[l + 3] = row[l + 1], row[l], row[l + 3], row[l + 2]
            else:
                row[l], row[l + 1], row[l + 2], row[l + 3] = row[l + 2], row[l + 3], row[l], row[l + 1]
            break
        smaller = (size - 1) * (size - 2) // 2
        hole = (size - 1) % 2 == 1 and size >= 4 and K == smaller - 1
        if K <= smaller and not hole:
            r -= 1  # viz: drop
        else:
            row[l], row[r] = row[r], row[l]  # viz: swap
            K -= 2 * size - 3
            l += 1
            r -= 1
    return row


def main():
    data = list(map(int, sys.stdin.read().split()))
    for q in range(data[0]):
        row = pair_swaps(data[1 + 2 * q], data[2 + 2 * q])
        print(" ".join(map(str, row)) if row else "-1")


main()
