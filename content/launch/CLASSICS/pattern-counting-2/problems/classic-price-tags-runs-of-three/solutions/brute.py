import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:n + 1]
    rows = []

    def place(i):
        if i == n:
            return all(length >= 3 for _, length in rows)
        x = a[i]
        tried = set()
        for r in range(len(rows)):
            last, length = rows[r]
            if last == x - 1 and min(length, 3) not in tried:
                tried.add(min(length, 3))
                rows[r] = (x, length + 1)
                if place(i + 1):
                    return True
                rows[r] = (last, length)
        rows.append((x, 1))
        if place(i + 1):
            return True
        rows.pop()
        return False

    print("YES" if place(0) else "NO")


main()
