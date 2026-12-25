import sys


def main():
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    out = [[] for _ in range(n + 1)]
    at = 3
    for _ in range(m):
        out[int(data[at])].append(int(data[at + 1]))
        at += 2
    answer = []
    for _ in range(q):
        t, p, r = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        seen = {(1, 0)}
        stack = [(1, 0)]
        while stack:
            room, minute = stack.pop()
            for next_room in out[room]:
                state = (next_room, (minute + 1) % p)
                if state not in seen:
                    seen.add(state)
                    stack.append(state)
        answer.append("1" if (t, r) in seen else "0")
    print("".join(answer))


main()
