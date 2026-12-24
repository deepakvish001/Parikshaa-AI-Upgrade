import sys


def first_bad_note(n, notes):
    # notes is a list of (x, y, kind), kind is "S" or "D".
    def fits(k):
        adj = [[] for _ in range(n + 1)]
        for x, y, kind in notes[:k]:
            flip = 1 if kind == "D" else 0
            if flip:
                adj[x].append((y, flip))
                adj[y].append((x, flip))
        van = [-1] * (n + 1)
        for start in range(1, n + 1):
            if van[start] >= 0:
                continue
            van[start] = 0
            stack = [start]
            while stack:
                u = stack.pop()
                for v, flip in adj[u]:
                    want = van[u] ^ flip
                    if van[v] < 0:
                        van[v] = want
                        stack.append(v)
                    elif van[v] != want:
                        return False
        return True

    low, high = 0, len(notes)
    while low < high:
        mid = (low + high + 1) // 2
        if fits(mid):
            low = mid  # viz: keep
        else:
            high = mid - 1  # viz: cut
    return low + 1 if low < len(notes) else 0


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    notes = [(int(data[2 + 3 * i]), int(data[3 + 3 * i]), data[4 + 3 * i]) for i in range(m)]
    print(first_bad_note(n, notes))


main()
