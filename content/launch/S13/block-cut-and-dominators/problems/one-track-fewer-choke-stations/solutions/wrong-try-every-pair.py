import sys


def risk(n, w, links):
    near = [set() for _ in range(n + 1)]
    for a, b in links:
        near[a].add(b)
        near[b].add(a)
    total = 0
    for shut in range(1, n + 1):
        first = 2 if shut == 1 else 1
        seen, todo = {shut, first}, [first]
        while todo:
            for x in near[todo.pop()]:
                if x not in seen:
                    seen.add(x)
                    todo.append(x)
        if len(seen) < n:
            total += w[shut]
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    w = [0] + data[2:n + 2]
    links = list(zip(data[n + 2::2], data[n + 3::2]))
    best = risk(n, w, links)
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            best = min(best, risk(n, w, links + [(a, b)]))
    print(best)


main()
