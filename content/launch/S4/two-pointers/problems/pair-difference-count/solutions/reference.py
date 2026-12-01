import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    h = sorted(int(x) for x in data[2:2 + n])
    # runs of equal heights: vals[t] is a height, cnts[t] how many students have it
    vals, cnts = [], []
    for x in h:
        if vals and vals[-1] == x:
            cnts[-1] += 1
        else:
            vals.append(x)
            cnts.append(1)
    m = len(vals)
    ans = 0
    if k == 0:
        # same height: any 2 of the c students of a run make a pair
        for c in cnts:
            ans += c * (c - 1) // 2
    else:
        j = 0
        for i in range(m):
            want = vals[i] + k
            while j < m and vals[j] < want:
                j += 1
            here = cnts[j] if j < m and vals[j] == want else 0
            ans += cnts[i] * here   # viz: look
    print(ans)


main()
