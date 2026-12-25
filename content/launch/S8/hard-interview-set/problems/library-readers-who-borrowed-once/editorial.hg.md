## Samasya

**Har range me wo card numbers gino jo theek ek baar aate hain.**

```text
Input         Output
6 3           2
5 7 5 5 9 7   1
1 2           1
1 6
3 5
```

5 7 5 5 9 7 me card 5 teen baar aur card 7 do baar aata hai, to poore register me sirf 9 gina jaata hai.

## Samasya samjho

- `l` aur `r` register ki positions hain, card numbers nahi.
- Range me repeat hone wala card kuch nahi jodta.
- Saare sawaal pehle se pata hain.

> **Note:** Sawaal pata hain, isliye unhe right end ke kram me hal kar sakte hain.

## Hal tak pahuncho

### Example 1: ek chhota register

Register 2 8 2 2. Entry 1 ke baad marks 1. Entry 2 ke baad: 1 1. Entry 3 phir card 2 hai: entry 1 -1 ban jaati hai, to -1 1 1, aur 1..3 ka sum 1. Entry 4: entry 3 -1 banti hai, entry 1 wapas 0, to 0 1 -1 1, aur 1..4 ka sum 1.

**Kyun ye example?** Isme teesri copy dikhti hai, jahan purana -1 hatana padta hai.

### Brute force

Har range ke andar cards gino. 30000 sawaal aur 30000 entries par ye karib 900 million steps hai.

### Optimal

r fix karo. Har card ki r tak ki copies dekho. Range l..r me wo theek ek baar tab hai jab l doosri sabse nayi copy ke baad ho aur sabse nayi copy se aage na ho. Sabse nayi copy par +1 aur usse pehli par -1 rakhne se is case me range sum 1 aur warna 0 aata hai. Nayi copy aane par pichhli sabse nayi ko -2, usse pehli ko +1, aur r par +1 do. Sum Fenwick tree rakhta hai. Sawaal r se sort karo.

## Code likho

Input padho, `onceOnly` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:library-readers-who-borrowed-o-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: teesri sabse nayi copy ko saaf karna bhoolna.

**Theek ek baar matlab sabse nayi copy andar aur usse pehli bahar.**
