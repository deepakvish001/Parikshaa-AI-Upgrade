import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, D = data[0], data[1]
    d = data[2:]
    if sum(d) != 2 * n - 2:
        print("NO")
        return
    left = [x - 1 for x in d]
    word = []

    def longest(cables):
        near = [[] for _ in range(n + 1)]
        for a, b in cables:
            near[a].append(b)
            near[b].append(a)
        best = 0
        for s in range(1, n + 1):
            stack = [(s, 0, 0)]
            while stack:
                v, up, far = stack.pop()
                best = max(best, far)
                for w in near[v]:
                    if w != up:
                        stack.append((w, v, far + 1))
        return best

    def decode():
        need = d[:]
        cables = []
        for x in word:
            leaf = need.index(1)
            cables.append((leaf + 1, x + 1))
            need[leaf] -= 1
            need[x] -= 1
        a, b = [i + 1 for i in range(n) if need[i] == 1]
        cables.append((a, b))
        return cables

    def rec():
        if len(word) == n - 2:
            cables = decode()
            return cables if longest(cables) == D else None
        for i in range(n):
            if left[i]:
                left[i] -= 1
                word.append(i)
                found = rec()
                word.pop()
                left[i] += 1
                if found:
                    return found
        return None

    answer = rec()
    if answer is None:
        print("NO")
        return
    print("YES")
    for a, b in answer:
        print(a, b)


main()
