import sys


def longest_fair(n, t, d, w):
    size = 1 << 17
    number = [0] * (size + 1)
    total = [0] * (size + 1)

    def change(v, sign):
        add = sign * v
        i = v
        while i <= size:
            number[i] += sign
            total[i] += add
            i += i & -i

    def smallest(c):
        at, got, step = 0, 0, size
        while step:
            nxt = at + step
            if nxt <= size and number[nxt] < c:
                at = nxt
                c -= number[nxt]
                got += total[nxt]
            step >>= 1
        return got + number_of(at + 1) * (at + 1)

    def number_of(v):
        count, i = 0, v
        while i:
            count += number[i]
            i &= i - 1
        j = v - 1
        while j:
            count -= number[j]
            j &= j - 1
        return count

    left, inside, best = 0, 0, 0
    for right in range(n):
        change(w[right], 1)
        inside += w[right]
        length = right - left + 1
        while length > t:
            gap = inside - smallest(length - t) - smallest(t)
            if gap <= d:
                break
            change(w[left], -1)
            inside -= w[left]
            left += 1
            length -= 1
        if length >= t and length > best:
            best = length
        length = right - left + 1  # viz: keep
    return best


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(longest_fair(data[0], data[1], data[2], data[3:]))


main()
