import sys


def team_sizes(n, asked):
    # Return a list with the team size for each member in asked.
    sizes = [0] * len(asked)
    for j, k in enumerate(asked):
        total, todo = 0, [k]
        while todo:
            member = todo.pop()
            if member <= n:
                total += 1
                todo.append(2 * member)
                todo.append(2 * member + 1)
        sizes[j] = total
    return sizes


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*team_sizes(data[0], data[2:]))


main()
