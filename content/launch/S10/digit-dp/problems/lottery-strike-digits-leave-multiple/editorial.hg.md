## Samasya

**Wo tickets gino jinke kuch digits rakh kar k ka positive multiple ban sake.**

```text
Input    Output
1000 5   416
```

k = 5 par rakha hua number 5 ya 0 par khatam hona chahiye, aur akela 0 count nahi hota.

## Samasya samjho

- Kaate gaye digits kahin bhi ho sakte hain, to rakhe digits saath saath hona zaroori nahi.
- Ek bhi achha choice ticket ko lucky bana deta hai.
- Bacha hua result 0 se bada hona chahiye.

> **Note:** Digits ke choices bahut zyada hain, par same remainder wale alag choices aage same behave karte hain.

## Hal tak pahuncho

### Example 1: ek ticket padhna

k = 7 aur ticket 254 lo. 2 ke baad set {2} hai. Digit 5, 25 mod 7 = 4 aur 5 jodta hai, to {2, 4, 5}. Digit 4 set ke har r ke liye 10r + 4 jodta hai, jisse 3, 2 aur 5 milte hain, aur 4 khud bhi. Set {2, 3, 4, 5} hai. 0 nahi, to 254 lucky nahi.

**Kyun ye example?** Isse dikhta hai ki set sirf badhta hai, aur naya digit khud bhi ek number shuru kar sakta hai.

### Brute force

Har ticket ke digits rakhne ke saare tareeke try karo. 10^18 tickets par ye namumkin hai.

### Optimal

Left se right padhte hue sirf rakhe ja sakne wale numbers ke remainders ka set matter karta hai. Use ek integer ke bits me rakho. Digit d har maujood r ke liye 10r + d jodta hai, aur d > 0 ho to d khud. Sets sirf badhte hain, to 0 aate hi ticket hamesha lucky hai. Isliye unlucky tickets gino: ban sakne wale haarne wale sets kuch hazaar hi hain. Move table ek baar banao, phir N par digit DP chalao. Leading zeros kuch nahi badalte, kyunki khaali set khaali rehta hai. Haarne walon ko N + 1 se ghatao.

## Code likho

Input padho, `countLucky` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-strike-digits-leave-mu-run]]

Time complexity O(S · 10 · (k + D)) hai aur extra space O(S) hai.

Aam galti: akele 0 ko multiple maan lena, ya haarne walon me ticket 0 ko bhool jaana.

**Jab aage ka sab remainders ke set par tika ho, to set ko hi state banao.**
