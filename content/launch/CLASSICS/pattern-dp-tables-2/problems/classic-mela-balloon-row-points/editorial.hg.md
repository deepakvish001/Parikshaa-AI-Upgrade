## Samasya

**Barabar padosi gubbaron ke tukde phod kar sabse zyada `k × k` points jodo.**

```text
Input       Output
5           13
2 5 5 2 2
```

Do 5 phodne se 4 milte hain. Phir 2 wale jud kar teen ho jate hain aur 9 dete hain. Total 13.

## Samasya samjho

- Tukde ka koi bhi hissa phod sakte ho, par poora tukda ek saath phodna hi sabse achha hai.
- Line jud jati hai, to door ke gubbare padosi ban sakte hain.
- Bade group chhote groups se bahut zyada dete hain.

> **Note:** Ek tukde ke points uske bahar ke gubbaron par bhi nirbhar hain, isliye sirf tukda poori state nahi hai.

## Hal tak pahuncho

### Example 1: ek rang teen jagah baanta hua

1 2 1 3 1 lo. Pehle 2 aur 3 phodo, har ek ka 1 point. Ab teen 1 saath hain aur 9 dete hain. Total 11. Koi 1 jaldi phodne par kam milta hai.

**Kyun ye example?** Isse dikhta hai ki intezaar fayde ka hai, aur group badhta reh sakta hai.

### Brute force

Har mumkin phodna aazmao aur har nayi line yaad rakho. 100 gubbaron par alag lines ki ginti bahut badi ho jati hai.

### Optimal

Pehle barabar padosiyon ko runs me jodo. `solve(l, r, k)` runs `l` se `r` ka best hai jab run `l` ke rang ke `k` gubbare uske theek pehle intezaar kar rahe hain. Ek raasta hai run `l` ko un `k` ke saath abhi phodna. Doosra raasta hai usi rang ka aage wala run `m` chunna, beech ke runs saaf karna, aur `l` wale gubbare `solve(m, r, ...)` me le jana. Lagbhag 100 × 100 × 100 states hain, har ek me 100 tak choices, par asli ginti bahut kam hoti hai.

## Code likho

Input padho, `maxPoints` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mela-balloon-row-point-run]]

Time complexity O(n⁴) hai aur extra space O(n³) hai.

Aam galti: sirf `l` aur `r` rakhna, ya do runs ko milne dena par teesre ko kabhi nahi.

**Jab bahar ki cheezein tukde ki value badalti hain, to unki ginti state me rakho.**
