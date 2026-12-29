## Samasya

**Har reader ko ek theheri hui sheet do, aur koi version utne se zyada mat rakho jitna kisi ko chahiye.**

```text
Input              Output
13                 4
save ram=4 dev=0   ram 1:4 3:11
open radio         ram 1:4 3:11 4:15
save ram=10        ram 3:11 4:15
save ram=11        0
read radio ram     dev 1:0
kept ram
open tv
save ram=15
kept ram
close radio
kept ram
read tv dev
kept dev
```

Save 3 ke baad `ram` ki list `1:4 3:11` hai. Version 1 `radio` ke liye jeeta hai, version 3 isliye ki wo sabse naya hai. Number 2 unke beech hai aur uska koi reader nahi.

## Samasya samjho

- Scorer kabhi reader ka intezaar nahi karta, aur reader kabhi scorer ka nahi.
- Version apne save se usi player ke agle version se theek pehle tak dikhta hai. Is beech ka koi khula number use zinda rakhta hai.
- Doosre players ke saves bhi number badhate hain, isliye reader ka number aksar is player ka number nahi hota.

> **Note:** Ek player ke versions zyada se zyada utne hote hain jitne alag views khule hain, aur ek sabse naya.

## Hal tak pahuncho

### Example 1: beech wala reader jaata hai

`om` ke versions 1, 2, 3 aur 4 hain, aur readers ne saves 1, 2 aur 3 ke baad open kiya. Chaaro rehte hain. 2 wala reader jaata hai. Version 2 number 2 se 3 ke theek pehle tak dikhta hai, aur ab wahan koi nahi, isliye 1, 3 aur 4 rehte hain.

**Kyun ye example?** Sabse purana reader ab bhi khula hai. Jo niyam sirf sabse purane ko dekhe, wo version 2 ko kisi ke liye nahi, bas yun hi rakhega.

### Brute force

Poori history rakho aur har sawaal par dekho ki har khula reader kya dekhta hai. Jawab sahi hain, par kuch bhi kabhi khaali nahi hota: sheet har ball ke saath badhti hai.

### Optimal

Har player ke versions kram se rakho aur khule numbers ek sorted list me, dohraav ke saath. Player ko saaf karne ke liye aakhri ke siva har version par dekho ki koi khula number uske span me hai ya nahi; binary search ye bata deta hai. Save ke baad ye saved players ke liye karo, aur close ke baad saare players ke liye.

## Code likho

Ek `ScoreSheet` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(versions kept * log readers) per close hai aur extra space O(versions that somebody sees) hai.

Aam galti: Sabse purane reader se neeche sab saaf karna aur upar kuch nahi. Tab ek commentator jo close karna bhool jaaye, poore match ke har version ko rok leta hai.

**Version apne readers ke liye jeeta hai: aakhri ke jaate hi use bhi jaana hai.**
