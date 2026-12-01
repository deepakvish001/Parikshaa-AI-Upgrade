import sys

# Treats a level of exactly a[d] + c as danger (>= instead of >), so a rise of exactly c counts.


def days_to_danger(a, c):
    n = len(a)
    ans = [-1] * n
    st = []
    for d in range(n - 1, -1, -1):
        limit = a[d] + c
        lo, hi, best = 0, len(st) - 1, -1
        while lo <= hi:
            mid = (lo + hi) // 2
            if a[st[mid]] >= limit:
                best = mid
                lo = mid + 1
            else:
                hi = mid - 1
        ans[d] = st[best] - d if best >= 0 else -1
        while st and a[st[-1]] <= a[d]:
            st.pop()
        st.append(d)
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    n, c = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    sys.stdout.write(" ".join(map(str, days_to_danger(a, c))) + "\n")


main()
