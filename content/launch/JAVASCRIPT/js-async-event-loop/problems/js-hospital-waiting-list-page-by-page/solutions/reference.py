import sys


def main():
    rows = sys.stdin.read().split("\n")
    p = int(rows[0])
    pages = [rows[i].split()[1:] for i in range(1, p + 1)]
    for k in map(int, rows[p + 2].split()):
        seen = 0
        i = 0
        while i < p and seen < k:
            print("fetch", i)
            for name in pages[i]:
                if seen == k:
                    break
                print("call", name)
                seen += 1
            i += 1
        print("seen:", seen)


main()
