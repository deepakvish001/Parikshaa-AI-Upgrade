import sys


def row_pairs(row):
    # Side-by-side pairs in one row: seats j and j + 1 both taken.
    pairs = 0
    for j in range(len(row) - 1):
        if row[j] == "S" and row[j + 1] == "S":
            pairs += 1
    return pairs


def main():
    data = sys.stdin.buffer.read().decode().split()
    r, c = int(data[0]), int(data[1])
    hall = data[2:2 + r]
    total = 0
    best_row, best_pairs = 1, -1
    for i in range(r):
        p = row_pairs(hall[i])
        total += p  # viz: row
        if p > best_pairs:  # strict >, so the first row wins a tie
            best_pairs = p
            best_row = i + 1  # viz: best
    sys.stdout.write(str(total) + " " + str(best_row) + "\n")


main()
