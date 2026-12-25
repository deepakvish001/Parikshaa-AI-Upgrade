import sys

def gate_report(rows):
    paid = 0
    fine = 0
    marks = []
    for ticket, child in rows:
        has = int(ticket) == 1
        paid += has
        if not has:
            fine += 20 if int(child) else 50
        marks.append("XO"[has])
    return paid, fine, "".join(marks)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    rows = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    paid, fine, marks = gate_report(rows)
    print(paid)
    print(fine)
    print(marks)


main()
