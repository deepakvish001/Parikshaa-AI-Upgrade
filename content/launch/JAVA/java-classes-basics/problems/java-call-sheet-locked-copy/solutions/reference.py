import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, limit, q = next(data), next(data), next(data)
    plan = [next(data) for _ in range(n)]
    first, second = list(plan), list(plan)
    out = []
    for _ in range(q):
        t, i, m = next(data), next(data) - 1, next(data)
        if t in (1, 4):
            sheet = first if t == 1 else second
            ok = sum(sheet) - sheet[i] + m <= limit
            if ok:
                sheet[i] = m
            out.append(f"{'yes' if ok else 'no'} {sheet[i]} {sum(sheet)}")
        else:
            out.append(f"{first[i]} {sum(first)}")
    for line in out:
        print(line)
    print(*first)
    print(*second)


main()
