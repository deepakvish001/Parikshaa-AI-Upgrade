import sys


def count_timetables(n):
    MOD = 1000000007
    soft = [1, 0, 0]
    hard = [0, 0, 0]
    for day in range(n):
        soft, hard = [2 * (soft[k] + hard[k]) % MOD for k in range(3)], [(soft[k - 1] + hard[k - 1]) % MOD for k in range(3)]  # viz: day
    return (soft[0] + hard[0]) % MOD


def main():
    print(count_timetables(int(sys.stdin.read())))


main()
