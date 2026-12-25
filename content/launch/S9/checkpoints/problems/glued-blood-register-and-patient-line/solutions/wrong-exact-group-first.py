import sys


def codes(text):
    # One number for each group: 1 for A, 2 for B, 4 for +.
    out, value = [], 0
    for ch in text:
        if ch == "A":
            value |= 1
        elif ch == "B":
            value |= 2
        elif ch in "+-":
            out.append(value | (4 if ch == "+" else 0))
            value = 0
    return out


def serve_line(bags, patients):
    # Return (patients served, position of the first bag left or 0).
    stock = [[] for _ in range(8)]
    for position, group in enumerate(codes(bags), 1):
        stock[group].append(position)  # viz: add
    head = [0] * 8
    served = 0
    for need in codes(patients):
        best, pick = 10**9, -1
        for g in range(8):
            if g & ~need == 0 and head[g] < len(stock[g]) and stock[g][head[g]] < best:
                best, pick = stock[g][head[g]], g
        if head[need] < len(stock[need]):
            pick = need
        if pick >= 0:
            head[pick] += 1
            served += 1  # viz: give
    rest = [stock[g][head[g]] for g in range(8) if head[g] < len(stock[g])]
    return served, min(rest) if rest else 0


def main():
    bags, patients = sys.stdin.read().split()
    print(*serve_line(bags, patients))


main()
