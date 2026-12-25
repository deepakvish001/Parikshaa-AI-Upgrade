import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    k, q = next(data), next(data)
    boards = [[] for _ in range(k + 1)]
    old = []
    held = made = 0
    out = []
    for _ in range(q):
        op, a = next(data), next(data)
        if op == 1:
            boards[a].append(next(data))
            held += 1
            made += 1
        elif op == 2:
            if boards[a]:
                boards[a].pop(0)
                held -= 1
        elif op in (3, 4):
            b = next(data)
            if a != b:
                held -= len(boards[a])
                if op == 3:
                    boards[a] = list(boards[b])
                    held += len(boards[a])
                    made += len(boards[a])
                else:
                    boards[a] = boards[b]
                    boards[b] = []
        elif op == 5:
            old.append(list(boards[a]))
            held += len(boards[a])
            made += len(boards[a])
        elif op == 6:
            old.append(boards[a])
            boards[a] = []
        else:
            i = next(data)
            held += len(old[i]) - len(boards[a])
            made += len(old[i])
            boards[a] = list(old[i])
        c = boards[a]
        out.append(f"{len(c)} {c[0] if c else -1} {sum(c)} {held} {made}")
    out.append("end 0")
    print("\n".join(out))


main()
