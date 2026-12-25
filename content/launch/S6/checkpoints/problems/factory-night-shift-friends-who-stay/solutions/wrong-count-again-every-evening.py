import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    friends = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b = data[3 + 2 * i], data[4 + 2 * i]
        friends[a].append(b)
        friends[b].append(a)
    listed = set(range(1, n + 1))
    evenings = 0
    while True:
        leaving = [v for v in listed if sum(1 for f in friends[v] if f in listed) < k]
        if not leaving:
            break
        listed.difference_update(leaving)
        evenings += 1
    print(evenings, len(listed))


main()
