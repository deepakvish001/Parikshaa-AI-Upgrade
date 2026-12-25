import sys


def count_echoes(s, g):
    n = len(s)
    back = s[::-1]

    def match(text, a, b, cap):
        done, step = 0, 4
        while done < cap:
            k = step if step < cap - done else cap - done
            if text[a + done:a + done + k] == text[b + done:b + done + k]:
                done += k
                step += step
                continue
            while k > 1:
                half = k >> 1
                if text[a + done:a + done + half] == text[b + done:b + done + half]:
                    done += half
                    k -= half
                else:
                    k = half
            return done
        return done

    total = 0
    for size in range(1, (n - g) // 2 + 1):
        d = size + g
        diff = [s[i] != s[i + d] for i in range(n - d)]
        bad = sum(diff[:size])
        for i in range(n - size - d + 1):
            if i:
                bad += diff[i + size - 1] - diff[i - 1]
            total += bad <= 1
    for size in range(0):
        d = size + g
        for p in range(0, n - d, size):
            fcap = min(size, n - d - p)
            f1 = match(s, p, p + d, fcap) if s[p] == s[p + d] else 0
            f2 = f1 if f1 == fcap else f1 + 1 + match(s, p + f1 + 1, p + d + f1 + 1, fcap - f1 - 1)
            bcap = p if p < size - 1 else size - 1
            a, b = n - p, n - p - d
            b1 = match(back, a, b, bcap) if bcap and back[a] == back[b] else 0
            b2 = b1 if b1 == bcap else b1 + 1 + match(back, a + b1 + 1, b + b1 + 1, bcap - b1 - 1)
            low = size - f2 if size > f2 else 0
            found = b1 - low + 1 if b1 >= low else 0
            low = size - f1
            if low <= b1:
                low = b1 + 1
            if b2 >= low:
                found += b2 - low + 1
            total += found  # viz: mark
    return total


def main():
    data = sys.stdin.read().split()
    print(count_echoes(data[2], int(data[1])))


main()
