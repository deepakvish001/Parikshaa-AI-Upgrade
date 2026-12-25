import sys


def fair_stretch(log):
    # Return (length, start) of the longest stretch with twice as many U as C.
    first = {0: 0}
    total, best, start = 0, 0, 0
    for i, letter in enumerate(log, 1):
        total += 1 if letter == "U" else -2
        if total not in first:  # viz: bill
            first[total] = i
        elif i - first[total] > best:
            best, start = i - first[total], first[total] + 1
    return best, start


def main():
    log = sys.stdin.readline().strip()
    print(*fair_stretch(log))


main()
