import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:n + 1]
    w = data[n + 1:2 * n]
    S = sum(a)

    def arrive(x, lose):
        return max(0, x - lose)

    for T in range(max(a), -1, -1):
        # a flow is positive when sent to the right, negative when sent to the left
        states = {0}
        for i in range(n):
            new = set()
            for before in states:
                choices = range(-S, S + 1) if i < n - 1 else [0]
                for after in choices:
                    have = a[i]
                    if before > 0:
                        have += arrive(before, w[i - 1])
                    elif before < 0:
                        have -= -before
                    if after > 0:
                        have -= after
                    elif after < 0:
                        have += arrive(-after, w[i])
                    if have >= T:
                        new.add(after)
            states = new
            if not states:
                break
        if states:
            print(T)
            return


main()
