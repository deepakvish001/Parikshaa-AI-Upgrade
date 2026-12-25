import sys


def main():
    data = sys.stdin.read().split()
    rows, cols = int(data[0]), int(data[1])
    grid = data[2:2 + rows]
    words = data[3 + rows:]

    def seek(word, k, i, j, used):
        if grid[i][j] != word[k]:
            return False
        if k == len(word) - 1:
            return True
        used.add((i, j))
        ok = False
        for x, y in ((i - 1, j), (i + 1, j), (i, j - 1), (i, j + 1)):
            if 0 <= x < rows and 0 <= y < cols and (x, y) not in used:
                if seek(word, k + 1, x, y, used):
                    ok = True
                    break
        used.discard((i, j))
        return ok

    hit = [w for w in words if any(seek(w, 0, i, j, set()) for i in range(rows) for j in range(cols))]
    print(len(hit))
    for w in hit:
        print(w)


main()
