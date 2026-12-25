import sys


def settle(rows, stack):
    while stack:
        carton, at = stack[-1]
        if at == len(rows[carton]):
            stack.pop()
        elif rows[carton][at] < 0:
            stack[-1][1] += 1
            stack.append([-rows[carton][at], 0])
        else:
            return True
    return False


def main():
    data = iter(sys.stdin.read().split())
    m, q = int(next(data)), int(next(data))
    rows = [[]]
    for _ in range(m):
        rows.append([int(next(data)) for _ in range(int(next(data)))])
    stack = [[1, 0]]
    for _ in range(q):
        op = next(data)
        # has_next should change nothing, so it walks a copy
        found = settle(rows, [frame[:] for frame in stack])
        if op == "has_next":
            print(1 if found else 0)
            continue
        if not found:
            print(-1 if op == "next" else 0)
            continue
        settle(rows, stack)
        if op == "next":
            carton, at = stack[-1]
            stack[-1][1] += 1
            print(rows[carton][at])
        else:
            stack.pop()
            print(1)


main()
