import sys


def reachable(before, after):
    seen = {before}
    todo = [before]
    while todo:
        row = todo.pop()
        if row == after:
            return True
        for i in range(len(row) - 1):
            pair = row[i : i + 2]
            if pair == "_L" or pair == "R_":
                new = row[:i] + pair[::-1] + row[i + 2 :]
                if new not in seen:
                    seen.add(new)
                    todo.append(new)
    return False


def main():
    data = sys.stdin.read().split()
    for k in range(int(data[0])):
        print("YES" if reachable(data[2 * k + 1], data[2 * k + 2]) else "NO")


main()
