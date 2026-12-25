import sys


def clean_up(n, val, left, right, lo, hi):
    # Return (kept, top_code, levels).
    kept, top, levels = 0, -1, 0
    todo = [(1, 0)]
    while todo:
        node, above = todo.pop()
        inside = lo <= val[node] <= hi  # viz: visit
        if inside:
            kept += 1
            if above == 0:
                top = val[node]
            above += 1
            levels = max(levels, above)
        for child in (left[node], right[node]):
            if child:
                todo.append((child, above if inside else above + 1))
    return kept, top, levels


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    print(*clean_up(n, val, left, right, int(data[-2]), int(data[-1])))


main()
