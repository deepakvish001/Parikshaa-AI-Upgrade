import sys


rows, cols = 0, 0
grid = []
row_at, col_at, heading = 0, 0, 0
home = (0, 0, 0)
calls, limit = 0, 0
cleaned = set()
STEP = ((-1, 0), (0, 1), (1, 0), (0, -1))


def used_call():
    global calls
    calls += 1
    if calls > limit:
        print("Too many questions")
        sys.exit(0)


def robot_move():
    global row_at, col_at
    used_call()
    a, b = row_at + STEP[heading][0], col_at + STEP[heading][1]
    if not (0 <= a < rows and 0 <= b < cols) or grid[a][b] != ".":
        return False
    row_at, col_at = a, b
    return True


def robot_turn_left():
    global heading
    used_call()
    heading = (heading + 3) % 4


def robot_turn_right():
    global heading
    used_call()
    heading = (heading + 1) % 4


def robot_clean():
    used_call()
    cleaned.add((row_at, col_at))


def clean_room():
    # Use only robot_move, robot_turn_left, robot_turn_right and robot_clean.
    seen = set()

    def paths(cell, goal, used):
        if cell == goal:
            return 1
        used.add(cell)
        total = 0
        for dr, dc in STEP:
            a, b = cell[0] + dr, cell[1] + dc
            if a * 100 + b in seen and (a, b) not in used:
                total += paths((a, b), goal, used)
        used.discard(cell)
        return total

    def visit(r, c, facing):
        seen.add(r * 100 + c)
        robot_clean()  # viz: clean
        for _ in range(4):
            dr, dc = STEP[facing]
            nr, nc = r + dr, c + dc
            if nr * 100 + nc not in seen and robot_move():
                visit(nr, nc, facing)
                paths((nr, nc), (r, c), set())
                robot_turn_left()
                robot_turn_left()
                robot_move()
                robot_turn_left()
                robot_turn_left()
            robot_turn_right()
            facing = (facing + 1) % 4

    visit(0, 0, 0)


def main():
    global rows, cols, grid, row_at, col_at, heading, home, limit
    data = sys.stdin.read().split()
    rows, cols = int(data[0]), int(data[1])
    row_at, col_at, heading = int(data[2]) - 1, int(data[3]) - 1, int(data[4])
    grid = data[5:]
    home = (row_at, col_at, heading)
    limit = 20 * rows * cols + 20
    sys.setrecursionlimit(20000)
    clean_room()
    print(len(cleaned), "YES" if (row_at, col_at, heading) == home else "NO")


main()
