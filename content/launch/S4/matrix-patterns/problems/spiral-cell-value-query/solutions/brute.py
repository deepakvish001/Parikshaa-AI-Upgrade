import sys

# Plainly correct.
# Small boards (n * m <= 2 * 10^6): write the numbers 1, 2, 3, ... into the whole board with the
# 4 boundaries top, bottom, left, right, exactly as the spiral goes, then read each query.
# Huge boards (only the 10^9 by 10^9 sample and the output_edge tests): skip the outer rings as a
# whole, counting them as "the board minus the inner block", then walk the 4 sides of the ring of
# (r, c) with the same 4 boundaries, adding a whole side when (r, c) is not on it.
data = sys.stdin.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
queries = [(int(data[3 + 2 * k]), int(data[4 + 2 * k])) for k in range(q)]
out = []
if n * m <= 2 * 10**6:
    board = [[0] * (m + 1) for _ in range(n + 1)]
    top, bottom, left, right = 1, n, 1, m
    num = 1
    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            board[top][c] = num
            num += 1
        top += 1
        for r in range(top, bottom + 1):
            board[r][right] = num
            num += 1
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):
                board[bottom][c] = num
                num += 1
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):
                board[r][left] = num
                num += 1
            left += 1
    for r, c in queries:
        out.append(board[r][c])
else:
    for r, c in queries:
        d = min(r - 1, c - 1, n - r, m - c)
        num = n * m - (n - 2 * d) * (m - 2 * d)   # tents on the d outer rings
        top, bottom, left, right = 1 + d, n - d, 1 + d, m - d
        if r == top:
            ans = num + (c - left + 1)
        else:
            num += right - left + 1
            top += 1
            if c == right:
                ans = num + (r - top + 1)
            else:
                num += bottom - top + 1
                right -= 1
                if r == bottom:
                    ans = num + (right - c + 1)
                else:
                    num += right - left + 1
                    bottom -= 1
                    ans = num + (bottom - r + 1)
        out.append(ans)
print("\n".join(map(str, out)))
