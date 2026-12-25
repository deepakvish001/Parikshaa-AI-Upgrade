import sys


def heavy_log(flight, weight, queries):
    n = len(flight)
    stacks = {}
    order = sorted(range(len(queries)), key=lambda k: queries[k][1])
    answer = [0] * len(queries)
    tree = [0] * (n + 1)
    marks = 0
    done = 0
    for i in range(1, n + 1):
        stack = stacks.setdefault(flight[i - 1], [])
        while stack and weight[stack[-1] - 1] < weight[i - 1]:
            stack.pop()
        block = stack[-1] if stack else 0  # viz: bag
        stack.append(i)
        if block:
            marks += 1
            at = block
            while at <= n:
                tree[at] += 1
                at += at & -at
        while done < len(order) and queries[order[done]][1] == i + 1 or done < len(order) and queries[order[done]][1] == n == i:
            l, r = queries[order[done]]
            before = 0
            at = l - 1
            while at > 0:
                before += tree[at]
                at &= at - 1
            answer[order[done]] = r - l + 1 - (marks - before)
            done += 1
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    flight = data[2:2 + n]
    weight = data[2 + n:2 + 2 * n]
    rest = data[2 + 2 * n:]
    queries = list(zip(rest[0::2], rest[1::2]))
    print("\n".join(map(str, heavy_log(flight, weight, queries))))


main()
