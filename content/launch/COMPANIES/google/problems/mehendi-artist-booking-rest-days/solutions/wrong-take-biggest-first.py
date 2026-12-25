import sys


def ok(taken, n):
    i = 0
    while i < n:
        if not taken[i]:
            i += 1
            continue
        j = i
        while j < n and taken[j]:
            j += 1
        length = j - i
        if length > 2 or any(taken[j:j + length]):
            return False
        i = j
    return True


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    pay = [int(x) for x in data[1:]]
    taken = [False] * n
    total = 0
    for i in sorted(range(n), key=lambda i: -pay[i]):
        taken[i] = True
        near = range(max(0, i - 6), min(n, i + 7))
        part = [taken[k] for k in near]
        if ok(part, len(part)):
            total += pay[i]
        else:
            taken[i] = False
    print(total)


main()
