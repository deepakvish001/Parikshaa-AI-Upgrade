## Samasya

**lo se hi tak wo numbers gino jinme paas ke digits barabar na hon aur digit sum k se divide ho.**

```text
Input         Output
1000 1035 4   7
```

1000 se 1035 me digit sum 4, 8 ya 12 hona chahiye. 1003 ya 1007 jaise numbers double 0 ki wajah se bahar hain.

## Samasya samjho

- Leading zeros number ka hissa nahi, to 7 ek hi digit hai.
- Dono ends gine jaate hain.
- Jawab 10^18 ke paas ja sakta hai, to 64 bit lo.

> **Note:** Range ko do prefixes se socho: hi tak ki ginti me se lo - 1 tak ki ginti ghatao.

## Hal tak pahuncho

### Example 1: 34 tak ke numbers

N = 34 aur k = 5 lo. Ek digit wale me sirf 5 ka sum 5 hai. Do digit: 30 se neeche 14, 19, 23, 28, aur 30 se 34 me 32. Ginti 6 hai. DP me pehla digit 1 aur 2 free hain, aur 3 tight hai.

**Kyun ye example?** Isme chhote numbers, free numbers aur N ke saath chalne wale numbers teeno hain.

### Brute force

Range ka har number ek ek karke check karo. 10^18 numbers par ye kabhi khatam nahi hota.

### Optimal

N ke digits left se chalo. Table rakho: N se pehle hi chhote ho chuke kitne prefixes ka remainder r aur aakhri digit a hai. Agle digit me a ke alawa koi bhi digit jodo. Har step par 1 se 9 se shuru hone wale naye chhote numbers aur abhi N se neeche girne wale prefixes bhi jodo. Tight prefix tabhi zinda hai jab tak N me khud double digit na ho. Ant me remainder 0 wali row jodo, aur N lucky ho to 1.

## Code likho

Input padho, `luckyBills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shop-bill-numbers-digit-rule-run]]

Time complexity O(19 · k · 100) hai aur extra space O(k · 10) hai.

Aam galti: number ko 0 se shuru hone dena; tab 5 dobara 05 ban kar gina jaata hai aur padosi wala niyam bigadta hai.

**N tak digit dar digit gino, sirf wahi yaad rakho jo aage kaam aaye.**
