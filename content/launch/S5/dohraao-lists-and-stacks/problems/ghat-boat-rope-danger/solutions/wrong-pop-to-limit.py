import sys

# Uses one plain monotonic stack and pops while the top is not above a[d] + c, then takes the top.
# For c = 0 that is the usual "next greater" loop, but for c > 0 it throws away days that are
# not above this day's limit and yet are the answer for an earlier day with a lower limit.


def days_to_danger(a, c):
    n = len(a)
    ans = [-1] * n
    st = []
    for d in range(n - 1, -1, -1):
        while st and a[st[-1]] <= a[d] + c:
            st.pop()
        ans[d] = st[-1] - d if st else -1
        st.append(d)
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    n, c = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    sys.stdout.write(" ".join(map(str, days_to_danger(a, c))) + "\n")


main()
