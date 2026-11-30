import sys

odd = [0]
even = [0]
fair = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    w = data[1:1 + n]
    # odd[i] = weight on odd places among boxes 1..i, even[i] = the same for even places.
    for i in range(1, n + 1):
        x = int(w[i - 1])
        odd.append(odd[i - 1] + (x if i % 2 == 1 else 0))
        even.append(even[i - 1] + (x if i % 2 == 0 else 0))   # viz: pre
    count = 0
    for i in range(1, n + 1):
        # Boxes before i keep their places. Boxes after i move 1 place left, so odd and even swap.
        new_odd = odd[i - 1] + (even[n] - even[i])
        new_even = even[i - 1] + (odd[n] - odd[i])   # viz: check
        if new_odd == new_even:
            count += 1
            fair.append(i)   # viz: fair
    print(count)


main()
