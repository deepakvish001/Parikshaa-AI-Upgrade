## Samasya

**Har window ka average uske asli hisson par lo, phir har window ka `g` wala number unhi hisson mein barabar baanto.**

```text
Input         Output
1             4.000000 3.000000
1 2 3         6.500000 7.000000
2 3 1 2 1 1   9.000000 11.000000
6 2 4         3.000000 4.000000 1.000000
8 10 12       5.000000 9.000000 4.000000
2 4
8 -4
6 10
```

Pehli window ko do asli hisse dikhte hain: average 4, aur uska number 2 har ek ke liye 1 ka share banta hai. Beech ki windows 4 se divide karti hain.

## Samasya samjho

- `out` mein har window aur channel ka ek average hai.
- `dx` ka shape map jaisa hai, border ke bina.
- Jo hissa kai windows ko dikhta hai, wo unke share jodta hai.

> **Note:** `dx` ka sum `g` ke sum ke barabar hai: window theek apna number hi baantti hai. Poore window size se divide karo to border par ye toot jaata hai.

## Hal tak pahuncho

### Example 1: teen hisson ki patti

Patti 2, 4, 9 hai, dono taraf ek khaali hissa, aur 3 ki window 2 se chalti hai. Windows ko 2, 4 aur phir 4, 9 dikhte hain, isliye averages 3 aur 6.5 hain. g = 10 aur 4 ho to share 5 aur 2 hain. Hisson ko 5, 7, 2 milta hai.

**Kyun ye example?** Dono windows border ko chhooti hain, isliye 3 ka fixed divisor har jagah galat hota.

### Brute force

Har window ke asli hisson ki list banao, average lo aur har ek mein share jodo. 25,000 hisson aur 40 by 39 ki window par ye plain Python ke karodon steps hain.

### Optimal

Ginti window ki jagah se tay hoti hai, values se nahi. Ones ke map par border lagao aur uske window sums lo: saari ginti mil jaati hai. Window ke andar ki ek jagah ke liye saari windows ek array step mein padhi ya di ja sakti hain, aur wahan koi do windows nahi milti. `g` ko ginti se divide karo, share border wale map mein jodo aur border kaat do.

## Code likho

Input padho, `share_blame` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(C · Ho · Wo · kh · kw) hai aur extra space O(C · (H + 2ph) · (W + 2pw)) hai.

Aam galti: Aage jaate waqt asli ginti lena, par wapasi mein poora window size.

**Window ne aage jaate waqt jisse divide kiya, wapasi mein bhi usi se divide karti hai.**
