import sys

# The spike is a stack. slips[i] is the i-th slip from the bottom; the top is the last cell.
# pre[i] is the total of the bottom i slips, so pre[0] = 0 and pre has one cell more than slips.
# pre grows and shrinks with the stack, so the top k slips are always pre[s] - pre[s - k].
slips = []
pre = [0]


def push_slip(x):
    slips.append(x)
    pre.append(pre[-1] + x)
    worth = pre[-1]  # viz: push


def pull_slip():
    if not slips:
        return  # an empty spike: nothing happens
    x = slips.pop()
    left = len(slips)  # viz: pull
    pre.pop()  # the total of the bottom slips below it does not change


def top_total(k):
    s = len(slips)
    take = min(k, s)  # fewer than k slips: take all of them
    ans = pre[s] - pre[s - take]  # viz: ask
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    out = []
    for _ in range(q):
        c = data[pos]
        pos += 1
        if c == b"+":
            push_slip(int(data[pos]))
            pos += 1
        elif c == b"-":
            pull_slip()
        else:
            out.append(str(top_total(int(data[pos]))))
            pos += 1
    sys.stdout.write("\n".join(out) + "\n")


main()
