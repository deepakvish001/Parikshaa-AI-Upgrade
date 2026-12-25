import sys


def longest_clip(s, k):
    # Return (length, start) of the longest clip whose letters all occur at least k times, (0, 0) if none.
    best, at = 0, 0

    def solve(left, right):
        nonlocal best, at
        piece = s[left:right]
        rare = {c for c in set(piece) if piece.count(c) < k}  # viz: piece
        if not rare:
            if right - left > best:
                best, at = right - left, left + 1
            return
        begin = left
        for i in range(left, right + 1):
            if i == right or s[i] in rare:
                if i - begin >= k:
                    solve(begin, i)
                begin = i + 1

    begin = 0
    total = {c: s.count(c) for c in set(s)}
    for i in range(len(s) + 1):
        if i == len(s) or total[s[i]] < k:
            if i - begin > best and i - begin >= k:
                best, at = i - begin, begin + 1
            begin = i + 1
    return best, at


def main():
    data = sys.stdin.read().split()
    print(*longest_clip(data[2], int(data[1])))


main()
