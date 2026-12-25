## Samasya

**Har hisse `l..r` ke andar bobbins ke wo jode gino jinke beech sirf strictly chhoti bobbins hain.**

```text
Input       Output
5 2         5
4 1 2 4 3   3
1 4
2 5
```

Heights 4 1 2 4 3. Bobbins 1 se 4 me teen padosi jode gine jaate hain, aur (1,3) aur (1,4) bhi, kyunki beech wali bobbins dono ends se chhoti hain.

## Samasya samjho

- Gine jaane wale jode ke dono ends `l..r` me hain, to unke beech ka sab bhi usi me hai.
- Joda bandh sakta hai ya nahi, ye sawaal par depend nahi karta.
- Beech me barabar height dhaaga rok deti hai.

> **Note:** To jodon ka set poori line ke liye ek hi baar nikalta hai.

## Hal tak pahuncho

### Example 1: do unchi bobbins ke beech gaddha

Heights 6 2 3 6 lo. Stack me 6, phir 2 jaata hai. Bobbin 3 us 2 ko pop karti hai, to (2,3) joda hai, aur wo neeche wale 6 se bhi judti hai, (1,3). Aakhri 6 us 3 ko pop karta hai, joda (3,4), aur pehle 6 se judta hai, (1,4). (1,2) ke saath kul 5 jode hain.

**Kyun ye example?** Isse pop hone wale jode aur bachi hui bobbin wale jode dono dikhte hain.

### Brute force

Har sawaal me hisse ka har joda try karo. Har sawaal par stack chalane se bhi karib 1.5 billion steps lagte hain.

### Optimal

Girti heights ke stack ke saath line par chalo. Har pop hui bobbin nayi bobbin se jodi banati hai, aur jo top par bachti hai wo bhi. Agar wo barabar hai to use hata do. Har pop par zyada se zyada ek joda aur har push par ek, to jode `2n` se kam hain. Sawaalon ko `l` ke bade se chhote kram me lo. Jin jodon ka left end kam se kam `l` hai unke right end Fenwick tree me daalo, aur `r` tak gino.

## Code likho

Input padho, `guidePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bobbin-guide-thread-pairs-in-s-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: barabar bobbin ko nayi ke neeche chhod dena. Baad me koi unchi bobbin uske paar jud jaayegi.

**Agar sirf linear jode matter karte hain to pehle unki list banao, phir offline gino.**
