q = int(input())
cuts = [int(x) for x in input().split()]
score = {}


def show(rows):
    print(" ".join(f"{p}:{s}" for p, s in rows) or "none")


for _ in range(q - 1):
    kind, *rest = input().split()
    if kind == "set":
        score[rest[0]] = int(rest[1])
    elif kind == "sizes":
        ends = cuts[1:] + [10**18]
        print(*[sum(a <= s < b for s in score.values()) for a, b in zip(cuts, ends)])
    else:
        order = sorted(score.items(), key=lambda e: (-e[1], e[0]))
        if kind == "top":
            show(order[:int(rest[0])])
        elif rest[0] not in score:
            print("none")
        elif kind == "rank":
            print(1 + sum(s > score[rest[0]] for s in score.values()))
        else:
            at = [p for p, _ in order].index(rest[0])
            n = int(rest[1])
            show([e for i, e in enumerate(order) if abs(i - at) <= n])
