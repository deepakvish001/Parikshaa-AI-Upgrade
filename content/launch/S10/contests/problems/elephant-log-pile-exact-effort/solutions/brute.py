import sys


def search(n, k, plan, height, lifted, effort):
    if len(plan) == 2 * n:
        return plan if effort == k else None
    if lifted < n:
        found = search(n, k, plan + "L", height + 1, lifted + 1, effort + height + 1)
        if found is not None:
            return found
    if height > 0:
        return search(n, k, plan + "U", height - 1, lifted, effort)
    return None


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, k = int(data[2 * i + 1]), int(data[2 * i + 2])
        found = search(n, k, "", 0, 0, 0)
        print(found if found is not None else -1)


main()
