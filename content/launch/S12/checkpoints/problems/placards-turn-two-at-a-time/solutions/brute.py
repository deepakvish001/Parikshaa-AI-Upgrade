import sys


def main():
    data = sys.stdin.read().split()
    now, want = data[1], data[2]
    seen = {now: 0}
    queue = [now]
    for row in queue:
        for i in range(len(row) - 1):
            if row[i] == row[i + 1]:
                c = "G" if row[i] == "W" else "W"
                new = row[:i] + c + c + row[i + 2:]
                if new not in seen:
                    seen[new] = seen[row] + 1
                    queue.append(new)
    print(seen.get(want, -1))


main()
