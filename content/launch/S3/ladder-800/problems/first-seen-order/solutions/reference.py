import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for tc in range(t):
        n = int(data[pos])
        a = data[pos + 1:pos + 1 + n]
        pos += 1 + n
        cnt = {}            # member -> cans so far
        order = []          # members in the order of their first can
        for x in a:
            x = int(x)
            if x in cnt:
                cnt[x] += 1                                                    # viz: again
            else:
                cnt[x] = 1
                order.append(x)                                                # viz: new
        out.append(str(len(order)))
        out.append(" ".join(map(str, order)))
        out.append(" ".join(str(cnt[x]) for x in order))                       # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
