import sys


def swap_gifts(n, m, k):
    # Return the box numbers from the front of the line, or [] if there is no answer.
    if (k - m) % 2 or k < m or k > m * (2 * n - 2 * m - 1):
        return []
    p = list(range(n))
    lo, hi, left = 0, n - 1, k
    for used in range(m):
        need = left - (m - used - 1)
        width = min(hi - lo, (need + 1) // 2)
        if width < 1:
            return []
        p[lo], p[lo + width] = lo + width, lo
        left -= 2 * width - 1
        hi -= 1 if lo + width == hi else 0
        lo += 1
        while lo < n and p[lo] != lo:
            lo += 1
    return [j + 1 for j in p] if left == 0 else []
    total = (k + m) // 2
    cross = n == 2 * m and (total - m) % 2 == 1
    if cross:
        total += 1
    dot = False
    if total >= m * m:
        line = ["."] * n
        for i in range(m):
            line[i] = "("
        extra = total - m * m
        for i in range(m - 1, -1, -1):
            shift = min(extra, n - 2 * m)
            extra -= shift
            line[m + i + shift] = ")"  # viz: close
    else:
        if (total - m) % 2:
            dot = True
            total -= 1
        line = [")"] * (2 * m)
        extra = (m * (2 * m + 1) - total) // 2 - m * (m + 1) // 2
        for i in range(m, 0, -1):
            shift = min(extra, i - 1)
            extra -= shift
            line[i + shift - 1] = "("  # viz: open
        if dot:
            line.insert(1, ".")
        line += ["."] * (n - len(line))
    partner = list(range(n))
    stack = []
    for i in range(n):
        if line[i] == "(":
            stack.append(i)
        elif line[i] == ")":
            j = stack.pop()
            partner[i], partner[j] = j, i  # viz: pair
    if cross:
        for p in range(n - 1):
            if line[p] == "(" and line[p + 1] == "(":
                a, b = partner[p], partner[p + 1]
                partner[p], partner[b] = b, p
                partner[p + 1], partner[a] = a, p + 1
                break
    return [j + 1 for j in partner]


def main():
    data = sys.stdin.read().split()
    for case in range(int(data[0])):
        n, m, k = (int(x) for x in data[3 * case + 1:3 * case + 4])
        answer = swap_gifts(n, m, k)
        print(" ".join(map(str, answer)) if answer else -1)


main()
