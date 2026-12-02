import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    d = sorted(set(int(x) for x in data[2:2 + n]))   # the taken lockers, sorted, each once
    m = len(d)
    # Below d[i] there are d[i] - 1 numbers; i of them are taken, so d[i] - 1 - i are free.
    # This grows with i. For a question k, find the first i with d[i] - 1 - i >= k:
    # exactly i taken lockers lie below the answer, so the answer is k + i.
    out = []
    for j in range(q):
        k = int(data[2 + n + j])
        lo, hi, pos = 0, m - 1, m   # pos = m: every taken locker is below the answer
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if d[mid] - 1 - mid >= k:
                pos = mid
                hi = mid - 1   # viz: yes
            else:
                lo = mid + 1   # viz: no
        out.append(k + pos)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
