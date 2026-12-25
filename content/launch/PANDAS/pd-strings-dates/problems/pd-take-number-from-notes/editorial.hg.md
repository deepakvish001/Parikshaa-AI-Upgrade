## Samasya

**`TK` ke baad likha sabse bada number kaunsa hai, aur kitne names mein koi nahi?**

```text
Input                   Output
1                       5 0
3 TK3_good TK5 TK2_NG
```

Teen names mein `TK` ke baad 3, 5 aur 2 milte hain, to jawab 5 hai, aur koi naam bina take ke nahi.

## Samasya samjho

- Sirf wahi digits ginte hain jo capital `TK` ke turant baad hain.
- Jis naam mein wo nahi, use ginna hai, take 0 nahi maanna.

> **Note:** take 0 bhi asli take hai.

## Hal tak pahuncho

### Example 1: aage camera number

`cam7_TK12`, `TK8` aur `pickup_4` lo. Pattern `TK(\d+)` se `12`, `8` aur ek missing value milti hai; `7` aur `4` kabhi nahi uthte. Ek value missing hai, to ginti 1. Integers mein 12, 8 se bada hai.

**Kyun ye example?** har naam mein number hai, par take sirf do mein.

### Brute force

Har naam ko letter by letter scan karke `TK` dhoondo aur loop se digits jodo. Speed theek hai, par code lamba hai aur naam ke ant par galti aasaan hai.

### Optimal

`str.extract` har text mein pattern dhoondta hai aur bracket ne jo pakda wo return karta hai. `expand=False` aur ek group se ek hi column milta hai. Bina match wale text missing ban jaate hain, to `isna().sum()` hi poochi gayi ginti hai. Unhe hatao, baaki ko `astype(int)` se badlo aur `max` lo; kuch na bache to `None` return karo.

## Code likho

Input padho, `take_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(n) hai.

Aam galti: text values ka `max` lena, jahan `8`, `12` ko hara deta hai.

**Theek wahi hissa extract karo jo chahiye, phir use sahi type do.**
