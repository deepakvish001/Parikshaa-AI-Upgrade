import sys


def count_pavings(r, c, grid):
    # Return the number of pavings modulo 1000000007.
    mod = 1000000007
    power = [3**j for j in range(c)]
    ways = {0: 1}  # key = profile * 2 + (previous cell covered from above)
    for i in range(r):
        for j in range(c):
            free = grid[i][j] == "."
            block = i > 0 and j > 0 and free and grid[i][j - 1] == "." and grid[i - 1][j] == "." and grid[i - 1][j - 1] == "."
            down = i + 1 < r and grid[i + 1][j] == "."
            left = j > 0 and free and grid[i][j - 1] == "."
            unit = power[j]
            nxt = {}
            for key, count in ways.items():
                code = key >> 1
                up = key & 1 if j else 0
                old = code // unit % 3
                base = code - old * unit
                if not free:
                    moves = [base * 2]
                elif old == 1:
                    moves = [base * 2 + 1]
                else:
                    moves = []
                    moves.append(base * 2)
                    if block and not up and old == 0 and code // power[j - 1] % 3 == 0:
                        moves.pop()
                    if down:
                        moves.append((base + unit) * 2)
                    if left and not up and code // power[j - 1] % 3 == 0:
                        moves.append((base + 2 * unit) * 2)
                for new in moves:
                    nxt[new] = (nxt.get(new, 0) + count) % mod
            ways = nxt  # viz: cell
    return sum(ways.values()) % mod


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    print(count_pavings(r, c, data[2 : 2 + r]))


main()
