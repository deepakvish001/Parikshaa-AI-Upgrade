def main():
    n, w, r = map(int, input().split())
    joy = list(map(int, input().split()))
    # Same days off in every block of w days: take the r best positions.
    totals = sorted((sum(joy[p::w]) for p in range(w)), reverse=True)
    print(sum(totals[:r]))


main()
