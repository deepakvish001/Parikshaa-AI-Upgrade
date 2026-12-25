import sys


def traced_codes(grid, words):
    # Return the codes of words that can be traced in grid, in list order.
    rows, cols = len(grid), len(grid[0])
    root = {}
    for index, word in enumerate(words):
        node = root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = index
    board = [list(row) for row in grid]
    hits = []

    def walk(i, j, parent):
        ch = board[i][j]
        node = parent.get(ch)
        if node is None:
            return
        if "$" in node:
            hits.append(node.pop("$"))
        board[i][j] = "#"  # viz: enter
        for x, y in ((i - 1, j), (i + 1, j), (i, j - 1), (i, j + 1), (i - 1, j - 1), (i - 1, j + 1), (i + 1, j - 1), (i + 1, j + 1)):
            if 0 <= x < rows and 0 <= y < cols:
                walk(x, y, node)
        board[i][j] = ch
        if not node:
            del parent[ch]

    for i in range(rows):
        for j in range(cols):
            walk(i, j, root)
    return [words[k] for k in sorted(hits)]


def main():
    data = sys.stdin.read().split()
    rows = int(data[0])
    grid = data[2:2 + rows]
    words = data[3 + rows:]
    answer = traced_codes(grid, words)
    print(len(answer))
    for word in answer:
        print(word)


main()
