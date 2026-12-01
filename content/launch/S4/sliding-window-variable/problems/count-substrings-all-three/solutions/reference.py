import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()
    cnt = {"R": 0, "G": 0, "B": 0}   # colours in the window s[left..right]
    left = 0
    ans = 0
    for right in range(n):
        cnt[s[right]] += 1
        # shrink while the window still holds all 3 colours
        while cnt["R"] > 0 and cnt["G"] > 0 and cnt["B"] > 0:
            cnt[s[left]] -= 1
            left += 1
        # pieces s[i..right] with i < left hold all 3 colours: there are left of them
        ans += left   # viz: add
    print(ans)


main()
