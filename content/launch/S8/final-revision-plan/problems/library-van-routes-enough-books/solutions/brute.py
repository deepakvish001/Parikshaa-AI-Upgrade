import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    books = data[3:3 + n]
    at = 3 + n
    routes = [data[at + 3 * j:at + 3 * j + 3] for j in range(m)]
    at += 3 * m
    days = sorted(set(t for u, v, t in routes))
    out = []
    for i in range(q):
        x, need = data[at + 2 * i] - 1, data[at + 2 * i + 1]
        answer = -1
        for day in [0] + days:
            seen = {x}
            grew = True
            while grew:
                grew = False
                for u, v, t in routes:
                    if t <= day and (u - 1 in seen) != (v - 1 in seen):
                        seen.add(u - 1)
                        seen.add(v - 1)
                        grew = True
            if sum(books[b] for b in seen) >= need:
                answer = day
                break
        out.append(answer)
    print(*out)


main()
