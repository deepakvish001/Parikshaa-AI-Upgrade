import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, L, R = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    # For the stretches that END on day i:
    #   run_r = how many have every price <= R  (peak <= R): the length of the run of prices <= R
    #   run_l = how many have every price <  L  (peak <  L): the length of the run of prices <  L
    # A stretch has its peak in [L, R] exactly when its peak is <= R but not < L.
    run_r = 0
    run_l = 0
    count = 0
    for i in range(n):
        run_r = run_r + 1 if a[i] <= R else 0
        run_l = run_l + 1 if a[i] < L else 0
        count += run_r - run_l  # viz: end
    sys.stdout.write(f"{count}\n")


main()
