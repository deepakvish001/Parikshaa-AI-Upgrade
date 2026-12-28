import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, m, extra, sends = (int(x) for x in data[at:at + 4])
        price = float(data[at + 4])
        at += 5
        first = None
        for i in range(k):
            all_letters = all_tokens = paid = 0
            for j in range(m):
                all_letters += int(data[at + i * m + j])
                piece = int(data[at + (k + i) * m + j])
                all_tokens += piece
                paid += piece + extra
            bill = paid / 1000000 * price * sends
            if first is None:
                first = bill
            print("%.6f %.6f %.6f" % (all_tokens / all_letters, bill, bill / first))
        at += 2 * k * m


main()
