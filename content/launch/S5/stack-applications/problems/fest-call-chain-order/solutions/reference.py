import sys


def call_order(n, kids):
    # kids[v] lists the juniors of v in increasing order.
    # Preorder with our own stack: pop a person, record the call, push the juniors
    # in DECREASING order so that the smallest one is on top and is called next.
    order = []
    st = [1]
    while st:
        u = st.pop()
        order.append(u)  # viz: call
        for c in reversed(kids[u]):
            st.append(c)  # viz: push
    return order


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    kids = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        kids[int(data[i - 1])].append(i)  # i grows, so every list is already increasing
    sys.stdout.write(" ".join(map(str, call_order(n, kids))) + "\n")


main()
