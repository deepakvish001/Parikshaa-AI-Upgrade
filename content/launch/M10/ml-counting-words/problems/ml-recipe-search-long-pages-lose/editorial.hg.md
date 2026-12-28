## Samasya

**Har query ke liye sabse achhe score wale zyada se zyada `top` pages do, jahan kam milne wale words zyada gine jaate hain aur lambe pages roke jaate hain.**

```text
Input           Output
1               2 0 0.626672 1 0.537147
3 5 2 3 1 1     2 1 1.496951 2 0.470004
2 0 1
6 0 0 2 3 3 4
4 2 4 1 1
1 0
2 4 3
```

Page 1 par word 0 do baar hai phir bhi wo page 0 se haarta hai, kyunki usmein 6 words hain jabki mean 4 hai.

## Samasya samjho

- Length matlab page ke saare words, dohraav ke saath.
- Khaali pages `N` mein bhi aur mean mein bhi gine jaate hain.
- Logarithm ke andar 1 hone se query word wale page ka score hamesha 0 se upar hota hai.

> **Note:** `k1` = 0 par sirf word ka hona gina jaata hai, aur gayab word ke liye formula 0 ko 0 se divide karta.

## Hal tak pahuncho

### Example 1: ek word, ek average page

`k1` = 2 lo aur mean length ka page, to bracket 1 hai. Word ek baar ho to count wala hissa 1 · 3 / 3 = 1. Do baar par 6 / 4 = 1.5, chaar baar par 12 / 6 = 2. Ye 3 tak kabhi nahi pahunchta.

**Kyun ye example?** Isse dikhta hai ki har nayi copy pichhli se kam madad karti hai.

### Brute force

Query ke har word ke liye saare pages par jao aur dobara gino. 8 words ki 50 queries aur 100,000 words par ye 40 million comparisons hain, wo bhi do baar.

### Optimal

Gain sirf word aur page par nirbhar hai. Saare pairs ek baar pages by words ki table mein gino, uske columns se rare aur rows se length wala hissa nikalo, aur gains bharo. Phir query apne columns jodti hai, dohraye hue bhi, aur stable sort chhote page number pehle rakh kar kram deta hai.

## Code likho

Input padho, `find_pages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N · V + q · N log N) hai aur extra space O(N · V) hai.

Aam galti: Query ka set bana dena. Do baar likha word do baar judna chahiye.

**Jo cheez query badal nahi sakti use ek baar nikal lo, phir har search ek chhota sum hai.**
