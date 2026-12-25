import sys


def best_share(k, codes):
    starts = {code[:d] for code in codes for d in range(1, len(code) + 1)}
    return sum(sum(1 for code in codes if code.startswith(s)) // k for s in starts)
    children = [{}]
    cnt = [0]
    for code in codes:
        node = 0
        for ch in code:
            if ch not in children[node]:
                children[node][ch] = len(cnt)
                children.append({})
                cnt.append(0)
            node = children[node][ch]
            cnt[node] += 1
    total = 0
    for node in range(1, len(cnt)):
        total += cnt[node] // k  # viz: node
    return total


def main():
    data = sys.stdin.read().split()
    print(best_share(int(data[1]), data[2:]))


main()
