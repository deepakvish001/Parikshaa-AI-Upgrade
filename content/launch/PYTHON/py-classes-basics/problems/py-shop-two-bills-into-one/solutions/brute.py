def totals(entries):
    result = []
    for name in sorted(set(n for n, _ in entries)):
        result.append((name, sum(q for n, q in entries if n == name)))
    return result


def text(entries):
    return ", ".join(f"{n} x {q}" for n, q in totals(entries)) or "empty"


def main():
    k, q = map(int, input().split())
    bills = [() for _ in range(k + 1)]
    for _ in range(q):
        p = input().split()
        if p[0] == "put":
            i = int(p[1])
            bills[i] = tuple(totals(bills[i] + ((p[2], int(p[3])),)))
            print("ok")
        elif p[0] == "add":
            i, j, t = int(p[1]), int(p[2]), int(p[3])
            bills[t] = tuple(totals(bills[i] + bills[j]))
            print(text(bills[t]))
        elif p[0] == "show":
            print(text(bills[int(p[1])]))
        elif p[0] == "same":
            print("yes" if totals(bills[int(p[1])]) == totals(bills[int(p[2])]) else "no")
        else:
            print("cannot")


main()
