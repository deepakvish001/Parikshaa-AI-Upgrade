import sys


def jam_time(meera, irfan, need):
    # meera and irfan are lists of (s, e). Return (jams, minutes).
    i = j = jams = total = 0
    while i < len(meera) and j < len(irfan):
        common = min(meera[i][1], irfan[j][1]) - max(meera[i][0], irfan[j][0])
        if common >= need:  # viz: pair
            jams += 1
            total += common
        if meera[i][1] < irfan[j][1]:
            i += 1
        else:
            j += 1
    return jams, total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, need = data[:3]
    pairs = list(zip(data[3::2], data[4::2]))
    print(*jam_time(pairs[:n], pairs[n:], need))


main()
