import sys


GAME = []
LIMIT = 26


def keep(parts, m, yes):
    out = []
    for l, r, lies in parts:
        if l <= m:
            c = lies + (0 if yes else 1)
            if c <= 1:
                out.append((l, min(r, m), c))
        if r > m:
            c = lies + (1 if yes else 0)
            if c <= 1:
                out.append((max(l, m + 1), r, c))
    return out


def weight(parts, rem):
    return sum((r - l + 1) * (1 if c else rem) for l, r, c in parts)


def ask(m):
    n, x, lie, used, parts = GAME
    if used >= LIMIT:
        print("Too many questions")
        sys.exit(0)
    GAME[3] = used = used + 1
    if x:
        answer = (x <= m) != (used == lie)
    else:
        rem = max(LIMIT - used + 1, 1)
        a, b = keep(parts, m, True), keep(parts, m, False)
        wa, wb = weight(a, rem), weight(b, rem)
        answer = wa > wb or (wa == wb and lie == 1)
    GAME[4] = keep(parts, m, answer)
    return answer


def find_code(n):
    low, high = 1, n
    while low < high:
        mid = (low + high) // 2
        first = ask(mid)
        if ask(mid) != first:
            first = ask(mid)
        if first:
            high = mid
        else:
            low = mid + 1
    return low
    parts = [(1, n, 0)]
    used = 0
    while sum(r - l + 1 for l, r, c in parts) > 1:
        rem = max(LIMIT - used, 1)
        clean = sum(r - l + 1 for l, r, c in parts if c == 0)
        total = sum((r - l + 1) * (1 if c else rem + 1) for l, r, c in parts)
        done_clean, done_lied, m = 0, 0, 1
        for l, r, c in parts:
            length = r - l + 1
            step = 1 if c else rem - 1
            before = done_clean * rem + done_lied + (clean - done_clean)
            if 2 * (before + length * step) >= total:
                k = 1
                if step:
                    k = max(1, (total - 2 * before + 2 * step - 1) // (2 * step))
                yes = before + k * step
                m = l + k - 1
                if m > 1 and abs(2 * (yes - step) - total) <= abs(2 * yes - total):
                    m -= 1
                break
            if c:
                done_lied += length
            else:
                done_clean += length
        answer = ask(m)  # viz: ask
        parts = keep(parts, m, answer)
        used += 1
    return parts[0][0]


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, x, lie = (int(v) for v in data[1 + 3 * i:4 + 3 * i])
        GAME[:] = [n, x, lie, 0, [(1, n, 0)]]
        found = find_code(n)
        if x:
            print(found)
        else:
            left = GAME[4]
            only = len(left) == 1 and left[0][0] == left[0][1] == found
            print("sure" if only else "not sure")


main()
