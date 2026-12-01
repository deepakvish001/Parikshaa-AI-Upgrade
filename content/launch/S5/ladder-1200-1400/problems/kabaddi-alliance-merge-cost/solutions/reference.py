import sys


def least_prize(a):
    # Greedy: a team that is not stronger than its two neighbours (a local minimum) should join the
    # weaker of its two neighbours first, paying its strength times that neighbour's strength; after
    # that it never matters again. A stack of strengths that fall from bottom to top finds every such
    # team in one pass.
    st = []
    total = 0
    for x in a:
        while st and st[-1] <= x:
            mid = st.pop()
            total += mid * (min(st[-1], x) if st else x)  # viz: pop
        st.append(x)  # viz: push
    while len(st) > 1:
        mid = st.pop()
        total += mid * st[-1]  # viz: final
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    print(least_prize(a))


main()
