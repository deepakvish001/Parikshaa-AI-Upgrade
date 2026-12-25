import sys


def tower_heights(n, e, c):
    # Batch i has c[i] pallets of level e[i]. Return the n heights.
    tower = []
    out = []
    for i in range(n):
        level, count = e[i], c[i]
        left_over = []
        while count:
            if tower and tower[-1] == level:
                tower.pop()
                up = level + 1
                while tower and tower[-1] == up:
                    tower.pop()
                    up += 1
                tower.append(up)
                count -= 1
            if count & 1:
                left_over.append(level)  # viz: odd
            count >>= 1
            level += 1
        tower.extend(reversed(left_over))
        out.append(len(tower))  # viz: done
    return out


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    e = [int(x) for x in data[1::2]]
    c = [int(x) for x in data[2::2]]
    print(*tower_heights(n, e, c))


main()
