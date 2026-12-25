import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    pairs = {}
    heard = [0] * (n + 1)

    def drop(x):
        y = pairs.pop(x, 0)
        if y:
            del pairs[y]

    for _ in range(q):
        op, i = next(data), next(data)
        if op == 1:
            j = next(data)
            if i != j:
                drop(i)
                drop(j)
                pairs[i] = j
                pairs[j] = i
            print(pairs.get(i, 0), pairs.get(j, 0))
        elif op == 2:
            old = pairs.get(i, 0)
            drop(i)
            print(pairs.get(i, 0), pairs.get(old, 0))
        else:
            p = pairs.get(i, 0)
            if p:
                heard[p] += 1
                print(p, heard[p])
            else:
                print("silent")
    print(*[pairs.get(x, 0) for x in range(1, n + 1)])
    print(*heard[1:])


main()
