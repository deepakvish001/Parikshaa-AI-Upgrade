import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    a = [int(x) for x in data[:7]]
    pre = [0] * 8                       # pre[j] = steps on the first j days of a week
    for j in range(7):
        pre[j + 1] = pre[j] + a[j]
    week = pre[7]
    q = int(data[7])
    for qi in range(q):
        l = int(data[8 + 2 * qi])
        r = int(data[9 + 2 * qi])
        # steps on days 1..x = full weeks + the first x % 7 days of the next week
        upto_r = (r // 7) * week + pre[r % 7]                                  # viz: upto-r
        upto_l = ((l - 1) // 7) * week + pre[(l - 1) % 7]                      # viz: upto-l
        out.append(str(upto_r - upto_l))                                       # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
