import sys


def leave_time(grid, k):
    r, c = len(grid), len(grid[0])
    flat = "".join(grid)
    dist = []
    for letter in "ABG":
        d = [-1] * (r * c)
        start = flat.index(letter)
        d[start] = 0
        queue = [start]
        for cell in queue:
            a, b = cell // c, cell % c
            for x, y in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
                if 0 <= x < r and 0 <= y < c and flat[x * c + y] != "#" and d[x * c + y] < 0:
                    d[x * c + y] = d[cell] + 1
                    queue.append(x * c + y)
        dist.append(d)  # viz: search
    best = -1
    for cell in range(r * c):
        a, b, g = dist[0][cell], dist[1][cell], dist[2][cell]
        if a >= 0 and b >= 0 and g >= 0:
            total = k * max(a, b) + g
            if best < 0 or total < best:
                best = total  # viz: better
    return best


def main():
    data = sys.stdin.read().split()
    print(leave_time(data[3:], int(data[2])))


main()
