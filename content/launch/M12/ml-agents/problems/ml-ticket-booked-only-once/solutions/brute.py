import sys


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, trains, tries, base, cap = [int(x) for x in rows[at].split()]
        left = [int(x) for x in rows[at + 1].split()]
        at += 2
        given = 0
        for _ in range(n):
            _, _, train, script = rows[at].split()
            at += 1
            train = int(train)
            answer = script.find("o")
            heard = script if answer < 0 else script[:answer + 1]
            ticket = 0
            if ("o" in heard or "l" in heard) and left[train] > 0:
                left[train] -= 1
                given += 1
                ticket = given
            waited = 0
            pause = base
            for _ in heard[1:]:
                waited += pause if pause < cap else cap
                pause += pause
            if answer >= 0:
                status = "booked" if ticket else "full"
            else:
                ticket = 0
                status = "failed" if set(heard) == {"d"} else "unsure"
            print(status, ticket, waited)
        print("seats", given)


main()
