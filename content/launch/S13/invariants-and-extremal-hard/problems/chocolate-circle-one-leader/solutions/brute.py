import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, k = data[:3]
    points = {}
    for i in range(m):
        u, v, w = data[3 + 3 * i:6 + 3 * i]
        points[u, v] = points[v, u] = w

    def grow(line, total):
        # line[0] is the leader; total counts the pairs without the leader
        last = line[-1]
        if len(line) >= 3 and (last, line[0]) in points and total % k == 0:
            return line
        for x in range(1, n + 1):
            if x not in line and (last, x) in points:
                more = points[last, x] if len(line) > 1 else 0
                found = grow(line + [x], total + more)
                if found:
                    return found
        return None

    for leader in range(1, n + 1):
        found = grow([leader], 0)
        if found:
            print(len(found))
            print(*found)
            return


main()
