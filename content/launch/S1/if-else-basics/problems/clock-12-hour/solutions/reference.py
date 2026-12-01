import sys


def main():
    data = sys.stdin.read().split()
    h, m = int(data[0]), int(data[1])     # viz: read
    h12 = h % 12                          # viz: h12
    if h12 == 0:
        h12 = 12
    if h < 12:
        part = "AM"
    else:
        part = "PM"                       # viz: part
    hh = str(h12)
    if h12 < 10:
        hh = "0" + hh                     # viz: hh
    mm = str(m)
    if m < 10:
        mm = "0" + mm                     # viz: mm
    print(hh + ":" + mm + " " + part)     # viz: print


main()
