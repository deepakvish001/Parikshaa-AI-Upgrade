import sys


def smallest_table(n, table):
    # table is a list of n strings. Return the rows of the smallest table.
    beat = [sum(1 << j for j in range(n) if table[i][j] == "1") for i in range(n)]
    for i in range(n):
        for j in range(i + 1, n):
            if not beat[i] >> j & 1:
                continue
            unseen = (1 << n) - (2 << i) ^ (1 << j)
            came = {j: -1}
            queue = [j]
            last = -1
            for v in queue:  # viz: search
                if v > j and beat[v] >> i & 1:
                    last = v
                    break
                new = beat[v] & unseen
                unseen ^= new
                while new:
                    w = new.bit_length() - 1
                    came[w] = v
                    queue.append(w)
                    new ^= 1 << w
            if last < 0:
                continue
            path = [i]
            while last >= 0:
                path.append(last)
                last = came[last]
            path.append(i)
            for winner, loser in zip(path[1:], path):
                beat[winner] ^= 1 << loser
                beat[loser] ^= 1 << winner
    return ["".join("1" if beat[i] >> j & 1 else "0" for j in range(n)) for i in range(n)]


def main():
    data = sys.stdin.read().split()
    print("\n".join(smallest_table(int(data[0]), data[1:])))


main()
