import sys


def total_radio_calls(n, people, par):
    # people and par are indexed 1..n (par from 2). Return the total modulo 1000000007.
    M = 1000000007
    ways = [1] * (n + 1)
    one = [p % M for p in people]
    two = [p * p % M for p in one]
    three = [p * p % M * p % M for p in one]
    done = [0] * (n + 1)
    for v in range(n, 1, -1):
        u = par[v]
        a, b = ways[u], ways[v]
        x1, x2, x3 = one[u], two[u], three[u]
        y1, y2, y3 = one[v], two[v], three[v]
        done[u] = (2 * (done[u] * b + done[v] * a) + a * y3) % M  # viz: close
        one[u] = (2 * x1 * b + a * y1) % M
        two[u] = (2 * x2 * b + 2 * x1 * y1 + a * y2) % M
        three[u] = (2 * x3 * b + 3 * x2 * y1 + 3 * x1 * y2 + a * y3) % M  # viz: grow
        ways[u] = 2 * a * b % M
    return (done[1] + three[1]) % M


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    people = [0] + d[1:n + 1]
    par = [0, 0] + d[n + 1:2 * n]
    print(total_radio_calls(n, people, par))


main()
