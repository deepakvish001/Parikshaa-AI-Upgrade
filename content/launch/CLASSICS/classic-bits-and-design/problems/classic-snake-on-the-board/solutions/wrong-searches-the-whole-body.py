import sys


def play_snake(R, C, food, moves):
    # food is a list of (row, col). Return the list of numbers to print.
    body = deque([0])
    taken = []
    taken.append(0)
    r = c = score = 0
    out = []
    for d in moves:
        r += (d == "D") - (d == "U")
        c += (d == "R") - (d == "L")
        eats = score < len(food) and food[score] == (r, c)
        if not eats:
            taken.remove(body.popleft())
        cell = r * C + c
        if r < 0 or r >= R or c < 0 or c >= C or cell in taken:
            out.append(-1)
            break
        body.append(cell)  # viz: step
        taken.append(cell)
        if eats:
            score += 1
        out.append(score)
    return out


def main():
    data = sys.stdin.read().split()
    R, C, f, m = [int(x) for x in data[:4]]
    food = [(int(data[4 + 2 * i]), int(data[5 + 2 * i])) for i in range(f)]
    print(*play_snake(R, C, food, data[4 + 2 * f]), sep="\n")


from collections import deque

main()
