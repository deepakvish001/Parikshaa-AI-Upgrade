import sys


def best(ring):
    m = len(ring)
    if m == 1:
        return 0
    answer = None
    for i in range(m):
        j = (i + 1) % m
        rest = [ring[x] for x in range(m) if x != i and x != j]
        rest.insert(i if j else 0, ring[i] + ring[j])
        value = abs(ring[i] - ring[j]) + best(rest)
        if answer is None or value < answer:
            answer = value
    return answer


def main():
    data = sys.stdin.read().split()
    print(best([int(x) for x in data[1:]]))


main()
