## Samasya

**Saare events ke baad final score batao.**

```text
Input   Output
WWLW    3 1
```

Home do baar score karta hai, Away ek baar, phir Home ek baar. Away kabhi 0 par nahi aata, to koi bonus nahi.

## Samasya samjho

- Har event theek ek point deta hai, aur kabhi do bonus points.
- Revival tabhi hota hai jab score karne wali team ka koi player out ho.
- All out ke baad khaali team phir poori ho jaati hai.

> **Note:** All out ke baad team wapas aaye to doosri team ki ginti nahi badalti.

## Hal tak pahuncho

### Example 1: do outs ke beech ek revival

`LLW` lo. Home 6 aur phir 5 reh jaata hai. W par Away 7 se 6 hota hai aur Home wapas 6. Score 1 aur 2 hai.

**Kyun ye example?** Isse dikhta hai ki revival score karne wali team ki madad karta hai, player khone wali ki nahi.

### Brute force

Saare 14 players ki list rakho aur unhe on-off karo. Yahan chalta hai, bas likhne me lamba hai.

### Optimal

Chaar numbers kaafi hain: dono teams ke court players aur points. Har event par ek ginti ghatao, point jodo, doosri ginti 7 tak badhao, aur all out sambhalo.

## Code likho

Input padho, `finalScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:all-out-scoreboard-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: revival ko 7 par na rokna, jisse team zyada majboot lagti hai.

**Simulation me har rule ko story ke kram me ek line me likho.**
