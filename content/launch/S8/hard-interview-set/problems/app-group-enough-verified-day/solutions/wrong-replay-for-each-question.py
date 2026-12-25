import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    verified = data[3:3 + n]
    rest = data[3 + n:]
    for i in range(q):
        u, s = rest[2 * m + 2 * i] - 1, rest[2 * m + 2 * i + 1]
        friends = [[] for _ in range(n)]
        answer = -1
        for day in range(m + 1):
            if day:
                a, b = rest[2 * day - 2] - 1, rest[2 * day - 1] - 1
                friends[a].append(b)
                friends[b].append(a)
            seen, todo = {u}, [u]
            while todo:
                x = todo.pop()
                for y in friends[x]:
                    if y not in seen:
                        seen.add(y)
                        todo.append(y)
            if sum(verified[x] for x in seen) >= s:
                answer = day
                break
        print(answer)


main()
