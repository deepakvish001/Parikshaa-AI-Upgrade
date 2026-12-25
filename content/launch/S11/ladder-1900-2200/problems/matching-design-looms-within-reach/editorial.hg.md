## Samasya

**Do designs ke liye unke looms ke wo jode gino jo `d` jagah ya usse kam door hain.**

```text
Input         Output
6 3 2         4
1 2 1 3 2 1   4
1 2           0
2 1
2 9
```

Design 1 jagah 1, 3, 6 par hai aur design 2 jagah 2, 5 par. Loom 2, looms 1 aur 3 ke paas hai, aur loom 5, looms 3 aur 6 ke paas, to jawab 4 hai.

## Samasya samjho

- `d` saare sawaalon me same hai, to jawab sirf do designs par depend karta hai.
- `a` aur `b` ka kram badalne se jawab nahi badalta.
- Jis design ka koi loom nahi, wo 0 deta hai.

> **Note:** Kram matter nahi karta, to jawab chhote number ko pehle rakh kar yaad karo.

## Hal tak pahuncho

### Example 1: teen looms banaam ek

Design 4 jagah 1, 5, 6 par aur design 8 jagah 4 par ho, `d = 2`. Design 8 ke looms kam hain, to us par loop chalao. Window jagah 2 se 6 hai, aur usme design 4 ki jagah 5 aur 6 aati hain. Jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki chhoti side par loop teen ki jagah ek step leta hai.

### Brute force

Har sawaal me `a` ka har loom aur `b` ka har loom dekho. Bade designs 30000 baar poochhe jaayen to billions steps lagte hain.

### Optimal

Har design ki jagahon ki sorted list rakho. Naye jode ke liye chhoti list par loop chalao aur badi me do binary search karo. Result save karo. Save kiya hua joda muft hai. Saare alag jode milke zyada se zyada karib `n · √q` loop steps lete hain, kyunki ek lambi list bahut kam doosri lambi lists se mil sakti hai.

## Code likho

Input padho, `closePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:matching-design-looms-within-r-run]]

Time complexity O(n · √q · log n) hai aur extra space O(n + q) hai.

Aam galti: dono me se sirf ek trick lagana. Memory ke bina do bade designs baar-baar gine jaate hain. Dono lists merge karne par ek bahut bada design har chhote saathi ke saath dobara chala jaata hai.

**Chhote group par loop chalao aur ek joda kabhi do baar mat gino.**
