import sys


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:int(rows[0]) + 1]:
        tries, base, codes = row.split()
        wait = int(base)
        for number, code in enumerate(codes, 1):
            print("try", number)
            if code == "O":
                print("ok: paid", number)
                break
            if code == "X" or number == len(codes):
                print("failed: error", number)
                break
            print("sleep", wait)
            print("woke")
            wait *= 2


main()
