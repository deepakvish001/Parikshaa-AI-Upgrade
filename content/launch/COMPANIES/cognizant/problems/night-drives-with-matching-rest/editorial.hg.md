## Samasya

**Raatein chuno taaki kamai sabse zyada ho aur run-aaram niyam bana rahe.**

```text
Input       Output
5           15
5 5 1 1 5
```

Pehli do raatein lene se 10 milte hain aur do khaali raatein zaroori ho jaati hain. Phir raat 5 le sakte hain, total 15.

## Samasya samjho

- Run 1 ya 2 raaton ka hai, to lagataar teen raatein kabhi allowed nahi.
- Khaali raatein us run par depend karti hain jo abhi khatam hua.
- Trip mana karna hamesha allowed hai, to jawab kam se kam 0 hai.

> **Note:** Totals lagbhag 5 guna 10 ki power 10 tak jaate hain, isliye 64 bit chahiye.

## Hal tak pahuncho

### Example 1: chhoti list aur ek lubhane wali jodi

Kamai 8, 7, 0, 6, 9 lo. Raat 1 aur 2 ki jodi 15 deti hai aur raat 3, 4 band kar deti hai, to sirf raat 5 aati hai: 24. Raat 1 akeli aur raat 4, 5 lene se 23 milta hai. Pehla chunaav jeetta hai.

**Kyun ye example?** Isse dikhta hai ki lamba run muft nahi: uske liye ek raat ka aaram zyada lagta hai, aur dono chunaav compare karne padte hain.

### Brute force

Raaton ka har set try karo aur niyam check karo. Ye 2 ki power n sets hain, to 25 raaton ke aaspaas hi bekaar ho jaata hai.

### Optimal

`one[i]` wo best total lo jiska aakhri run sirf raat `i` hai, aur `two[i]` jiska aakhri run raat `i-1` aur `i` hai. Raat `s` se shuru hone wala naya run `s-2` ya pehle khatam hue single run ke baad, ya `s-3` ya pehle khatam hue double run ke baad aa sakta hai. Dono lists ke prefix maximum rakho, to har raat ka kaam constant hai. Jawab dono maximum me bada wala hai.

## Code likho

Input padho, `bestPay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-drives-with-matching-res-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf ek array rakhna, jo bhool jaata hai ki aakhri run kitna lamba tha.

**Agar aage ka faisla is par depend kare ki aapne kaise khatam kiya, to wo state me rakho.**
