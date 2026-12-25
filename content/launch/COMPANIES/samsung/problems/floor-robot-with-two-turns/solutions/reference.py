import sys


def robot_report(grid, t):
    R, C = len(grid), len(grid[0])
    flat = "".join(grid)
    cell, face, side = flat.index("S"), 1, 0
    seen = [-1] * (R * C * 8)
    states, turns = [], [0]
    now = 0
    while True:
        key = cell * 8 + face * 2 + side
        if now == t or seen[key] >= 0:
            break
        seen[key] = now
        states.append(key)
        r, c = divmod(cell, C)
        nr = r + (-1, 0, 1, 0)[face]
        nc = c + (0, 1, 0, -1)[face]
        made = turns[-1]
        if nr < 0 or nr >= R or nc < 0 or nc >= C or flat[nr * C + nc] == "#":
            face = (face + (1 if side == 0 else 3)) % 4  # viz: turn
            side ^= 1
            made += 1
        else:
            cell = nr * C + nc  # viz: move
            if flat[cell] == "*":
                side ^= 1
        turns.append(made)
        now += 1
    total = turns[now]
    if now < t:
        first = seen[key]
        rounds, rest = divmod(t - first, now - first)
        total = turns[first + rest] + rounds * (turns[now] - turns[first])
        key = states[first + rest]
    cell, face = key // 8, key % 8 // 2
    return cell // C + 1, cell % C + 1, "NESW"[face], total


def main():
    data = sys.stdin.read().split()
    R, t = int(data[0]), int(data[2])
    print(*robot_report(data[3:3 + R], t))


main()
