import sys

sys.setrecursionlimit(10000)


def solve_column(col, k, col_sum, carry, cols, result, val, used, lead, letters, best, count):
    # Base case: every column is done. The sum is right only if no carry is left over.
    if col == len(result):
        if carry == 0:
            count[0] += 1
            digits = "".join(str(val[ch]) for ch in letters)
            if best[0] is None or digits < best[0]:
                best[0] = digits  # viz: found
        return
    cells = cols[col]
    if k < len(cells):
        ch = cells[k]
        if val[ch] >= 0:
            # This letter already has a digit (from an earlier column or row): just add it.
            solve_column(col, k + 1, col_sum + val[ch], carry, cols, result, val, used, lead, letters, best, count)
            return
        r = result[len(result) - 1 - col]
        later = cells[k + 1:]
        if val[r] >= 0 and ch not in later and all(val[x] >= 0 for x in later):
            # Forced digit: ch is the last unknown letter of this column and the result digit is known,
            # so only one digit can make the column add up.
            d = (val[r] - col_sum - carry - sum(val[x] for x in later)) % 10
            digits = [d]
        else:
            digits = range(10)
        for d in digits:
            # Rules first: a digit used by another letter, or a leading zero, is never tried.
            if used[d] or (d == 0 and ch in lead):
                continue
            used[d] = True  # choose
            val[ch] = d
            solve_column(col, k + 1, col_sum + d, carry, cols, result, val, used, lead, letters, best, count)
            used[d] = False  # unchoose
            val[ch] = -1
        return
    # All letters of this column are known: the result letter must be (col_sum + carry) % 10.
    total = col_sum + carry
    d = total % 10
    r = result[len(result) - 1 - col]
    if val[r] >= 0:
        if val[r] == d:
            solve_column(col + 1, 0, 0, total // 10, cols, result, val, used, lead, letters, best, count)  # viz: next
        return
    if used[d] or (d == 0 and r in lead):
        return
    used[d] = True
    val[r] = d
    solve_column(col + 1, 0, 0, total // 10, cols, result, val, used, lead, letters, best, count)  # viz: next
    used[d] = False
    val[r] = -1


def solve_puzzle(puzzle):
    left, result = puzzle.split("=")
    words = left.split("+")
    # The result is at least as long as the longest addend, and at most one digit longer:
    # 5 addends below 10^L add up to less than 5 * 10^L.
    longest = max(len(w) for w in words)
    if longest > len(result) or len(result) > longest + 1:
        return 0, None
    letters = sorted(set("".join(words) + result))
    # Leading letters of words with two or more letters may not be 0.
    lead = set(w[0] for w in words + [result] if len(w) > 1)
    # cols[c] = the letters of the addends in column c, counted from the right.
    cols = [[w[len(w) - 1 - c] for w in words if c < len(w)] for c in range(len(result))]
    val = {ch: -1 for ch in letters}
    used = [False] * 10
    best = [None]
    count = [0]
    solve_column(0, 0, 0, 0, cols, result, val, used, lead, letters, best, count)
    return count[0], best[0]


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for puzzle in data[1:1 + t]:
        count, best = solve_puzzle(puzzle)
        out.append(str(count))
        if count > 0:
            letters = sorted(set(puzzle) - set("+="))
            digit = dict(zip(letters, best))
            out.append("".join(digit.get(ch, ch) for ch in puzzle))
    sys.stdout.write("\n".join(out) + "\n")


main()
