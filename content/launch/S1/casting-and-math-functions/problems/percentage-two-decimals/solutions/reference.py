import sys


def main():
    data = sys.stdin.read().split()
    o, t = int(data[0]), int(data[1])       # viz: read
    scaled = o * 100                        # viz: scale
    pct = scaled / t                        # viz: divide
    print(f"{pct:.2f}")                     # viz: print


main()
