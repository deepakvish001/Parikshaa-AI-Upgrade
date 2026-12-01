import sys


def widest_climb(a):
    # A climb is i < j with a[i] <= a[j]. Only a checkpoint lower than every checkpoint before it can
    # be the best start, so the stack keeps those: values strictly falling from bottom to top.
    st = []
    for i in range(len(a)):
        if not st or a[i] < a[st[-1]]:
            st.append(i)  # viz: start
    best = 0
    # Walk the ends from the right. A start popped by end j is done: any later end is to the left of j.
    for j in range(len(a) - 1, -1, -1):
        while st and a[st[-1]] <= a[j]:
            best = max(best, j - st[-1])
            st.pop()  # viz: pair
    return best


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(v) for v in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        out.append(str(widest_climb(a)))
    sys.stdout.write("\n".join(out) + "\n")


main()
