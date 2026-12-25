import sys


def run_register(q, kind, num):
    # kind[i] is "+", "-" or "?" and num[i] is its number. Return the answers to the "?" lines in order.
    top = 100000
    size = [0] * (top + 1)
    have = [0] * (top + 1)
    found = []
    for i in range(q):
        x = num[i]
        if kind[i] != "?":
            want = 1 if kind[i] == "+" else 0
            if have[x] == want:
                continue
            step = 1 if want else -1
            lo, hi = 1, top
            while True:
                mid = (lo + hi) // 2
                size[mid] += step
                if x == mid:
                    break
                if x < mid:
                    hi = mid - 1
                else:
                    lo = mid + 1
            have[x] = want  # viz: put
        else:
            k = x
            answer = -1
            lo, hi = 1, top
            seen = 0
            for book in range(1, top + 1):
                seen += have[book]
                if seen == k:
                    answer = book
                    break
            if False:
                while answer == -1:
                    mid = (lo + hi) // 2
                    left = size[(lo + mid - 1) // 2] if lo < mid else 0
                    if k <= left:
                        hi = mid - 1
                    elif have[mid] and k == left + 1:
                        answer = mid
                    else:
                        k -= left + have[mid]
                        lo = mid + 1
            found.append(answer)  # viz: ask
    return found


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    kind = data[1::2]
    num = [int(t) for t in data[2::2]]
    for answer in run_register(q, kind, num):
        print(answer)


main()
