## Samasya

**Gole ke dancers ko 2 se k padosiyon ki teams me baanto taaki (sabse lamba minus sabse chhota) ka total sabse kam ho.**

```text
Input            Output
5 4              3
10 30 31 32 11
```

Height 11 aur 10 sirf jod ke aar-paar padosi hain. Doosri team 30, 31, 32 ke saath total 1 + 2 = 3 hai.

## Samasya samjho

- Dancers apni jagah par rehte hain, to team gole ka ek hissa hai.
- Team dancer `n-1` se dancer `0` tak paar ja sakti hai.
- Split na ho to `-1` print karo.

> **Note:** Gole ka koi pehla dancer nahi, isliye akela line solution jod paar karne wali teams chhod deta hai.

## Hal tak pahuncho

### Example 1: ek gola jisme jod matter karta hai

Heights 8, 2, 3, 9 aur k = 2 lo. Jod par kaatne se teams (8,2) aur (3,9), cost 6 + 6 = 12. Ek jagah pehle kholne par teams (9,8) aur (2,3), cost 1 + 1 = 2.

**Kyun ye example?** Dono openings me bada fark hai, isse dikhta hai ki ek se zyada try karni padti hai.

### Brute force

Gole me cut jagahon ka har set try karo aur sizes check karo. 2^n sets hain, 100000 dancers ke liye namumkin.

### Optimal

Dancer 0 ek team me hai, aur wo team dancer 0 se 0 se k-1 jagah pehle shuru hoti hai. To gole ko in har jagah se kholo. Line me `cost[i]` pehle `i` dancers ka best total hai: aakhri team size 2 se `k` tak try karo, badhte hue uski max aur min height rakho. Jawab saari openings ka sabse chhota `cost[n]` hai.

## Code likho

Input padho, `leastUneven` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garba-ring-height-teams-run]]

Time complexity O(n · k²) hai aur extra space O(n) hai.

Aam galti: sirf dancer 0 se line solve karna, ya sirf k-1 openings try karna.

**Gole ko todne ke liye tay karo ki ek item wala group kahan se shuru hota hai.**
