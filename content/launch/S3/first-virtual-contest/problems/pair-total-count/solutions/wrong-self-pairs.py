import sys
from bisect import bisect_left

# Bug: for every student it counts the partners with a score >= k - a_i in the WHOLE sorted
# list, then halves the total to undo the double count. But the whole list also contains the
# student himself: whenever 2 * a_i >= k he is counted as his own partner. On sample 1, class
# 1 (3 8 5 2 7, k = 10) the scores 5, 7 and 8 pair with themselves: (12 + 3) // 2 = 7, not 6.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        a = sorted(int(x) for x in data[pos + 2:pos + 2 + n])
        pos += 2 + n
        total = 0
        for x in a:
            total += n - bisect_left(a, k - x)
        out.append(str(total // 2))
    print("\n".join(out))


main()
