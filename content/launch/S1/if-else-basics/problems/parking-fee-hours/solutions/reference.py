import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])                      # viz: read
    if m <= 60:
        fee = 20
    else:
        extra = m - 60                    # viz: extra
        hours = (extra + 59) // 60        # viz: hours
        fee = 20 + hours * 10             # viz: fee
    print(fee)                            # viz: print


main()
