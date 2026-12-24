## Samasya

**Ek wire aise kaato ki dono taraf ke gharon ki ginti sabse paas ho.**

```text
Input       Output
5           2 2
2 3 4 3 2
1 1 2 3
```

Pole 2 ke upar wala wire 14 gharon ko 6 neeche aur 8 upar me baant-ta hai, farak 2. Koi aur wire isse behtar nahi.

## Samasya samjho

- `h[i]` pole `i` ke ghar hain, aur ye zero bhi ho sakta hai.
- Wire ka naam uske neeche wale pole se hota hai, to poles 2 se n tak n - 1 wires hain.
- Wire `i` ke neeche wala hissa pole `i` aur usse bijli paane wale saare poles hain.

> **Note:** Parent ka number hamesha chhota hota hai. Isliye ulta chalne par har child apne parent se pehle aata hai.

## Hal tak pahuncho

### Example 1: ek chhoti line jiska aakhri sira bhari hai

4 poles ek line me lo, ghar 1, 2, 3, 6. Ulta chalne par totals 12, 11, 9 aur 6 bante hain. Kul 12 hai. Pole 2 ke upar kaatne par farak 10, pole 3 ke upar 6, aur pole 4 ke upar 0 hai. Jawab pole 4 hai.

**Kyun ye example?** Sabse achha wire door wale sire par hai, to sirf transformer ke paas wale wires dekhne se wo chhoot jaata.

### Brute force

Har wire ke liye har pole se upar chalkar dekho ki wo us wire ke neeche hai ya nahi. Ye lagbhag n squared ya usse zyada steps hain, 100000 poles ke liye bahut slow.

### Optimal

`below[i]` rakho, yaani pole `i` aur uske neeche ke ghar. n se 2 tak `below[i]` ko `below[parent[i]]` me jodo. Ab `i` ke upar kaatne par ek taraf `below[i]` aur doosri taraf `total - below[i]` ghar hain, to farak `|total - 2 * below[i]|` hai. Sabse chhota rakho, aur sirf strictly chhota milne par badlo.

## Code likho

Input padho, `bestCut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:grid-wire-cut-balance-houses-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har wire ke liye subtree dobara ginna, ya `<=` lagana jisse barabar wires me aakhri wala reh jaata hai.

**Jab parent pehle aata hai, to ek ulta pass saare subtree sums de deta hai.**
