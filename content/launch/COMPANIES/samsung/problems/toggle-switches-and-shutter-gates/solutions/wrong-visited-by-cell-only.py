import sys


def fewest_steps(mall):
    R, C = len(mall), len(mall[0])
    flat = "".join(mall)
    start = flat.index("S") * 16
    dist = [-1] * (R * C * 16)
    dist[start] = 0
    queue = [start]
    for state in queue:
        cell, mask = divmod(state, 16)
        if flat[cell] == "E":
            return dist[state]
        r, c = divmod(cell, C)
        for y, x in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            if y < 0 or y >= R or x < 0 or x >= C:
                continue
            ch = flat[y * C + x]
            if ch == "#" or ("A" <= ch <= "D" and not mask >> (ord(ch) - 65) & 1):
                continue
            after = mask
            if "a" <= ch <= "d":
                after ^= 1 << (ord(ch) - 97)
            nxt = (y * C + x) * 16 + after
            if max(dist[nxt - after:nxt - after + 16]) < 0:
                dist[nxt] = dist[state] + 1  # viz: push
                queue.append(nxt)
    return -1


def main():
    data = sys.stdin.read().split()
    R = int(data[0])
    print(fewest_steps(data[2:2 + R]))


main()
