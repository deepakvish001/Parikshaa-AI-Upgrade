import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()
    # bal = (P so far) - (A so far). A leave day L changes nothing.
    bal = 0
    count = 0
    for i in range(n):
        ch = s[i]
        if ch == "P":
            bal += 1
        elif ch == "A":
            bal -= 1
        day = i + 1  # viz: step
        if bal == 0:  # days 1..day have as many P as A
            count += 1  # viz: match
    sys.stdout.write(f"{count}\n")


main()
