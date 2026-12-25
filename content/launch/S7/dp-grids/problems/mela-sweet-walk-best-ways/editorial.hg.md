## Samasya

**Sabse zyada mithai aur utni mithai dene wale raaston ki ginti nikaalo.**

```text
Input   Output
2 3     7 1
1 2 0
3 2 1
```

Teen raaste hain jo 4, 6 aur 7 mithai jama karte hain. 7 tak sirf ek pahunchta hai, to jawab `7 1` hai.

## Samasya samjho

- Raasta sirf right ya down chalta hai, isliye usme hamesha `n + m - 1` stalls hote hain.
- Pehla number mithai ka total hai, doosra raaston ki ginti.
- Doosra number modulo `1000000007` liya jaata hai; total chhota hai, us par modulo nahi lagta.

> **Note:** Same total wale do raaste phir bhi do raaste hain. Ginti me sab rehne chahiye.

## Hal tak pahuncho

### Example 1: maidan ke beech me barabari

Rows `0 2` aur `2 0` lo. Upar wale pehle stall par total 0 hai, ek raaste se. Uske daayein aur neeche wale stall par total 2 hai, ek-ek raaste se. Aakhri stall ko do barabar taraf dikhti hain, to uska total 2 aur ginti 1 + 1 = 2 hai.

**Kyun ye example?** Dono taraf se same total aata hai, isliye yahin dono gintiyan jodni hain. Jo program ek hi taraf rakhta hai wo 1 print karta hai.

### Brute force

Har raasta chalo aur mithai jodo. 300 by 300 ke maidan me itne raaste hain ki koi computer unhe nahi chal sakta, isliye ye tareeka bekaar hai.

### Optimal

Kisi stall tak best raasta upar ya baayein wale stall tak ka best raasta hai, plus ye stall. To dono totals me bada lo. Us total wale raaste wahi hain jo us total wali taraf se aate hain: ek ginti copy karo, ya barabari me dono jodo. Nayi row ko sirf pichhli row chahiye, isliye totals ka ek array aur gintiyon ka ek array kaafi hai.

## Code likho

Input padho, `bestWalks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-sweet-walk-best-ways-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: har baar dono taraf ki gintiyan jodna, tab bhi jab ek taraf ka total chhota ho.

**Best value aur uske tareekon ki ginti saath chalti hain, aur barabari me ginti judti hai.**
