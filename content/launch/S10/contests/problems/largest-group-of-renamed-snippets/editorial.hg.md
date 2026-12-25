## Samasya

**Length `m` ke wo sab snippets group karo jo variables ke naam badalne par barabar ho jaate hain, aur sabse bada group batao.**

```text
Input               Output
8 3                 2 1
4 9 4 -1 -1 7 2 7
```

`4 9 4` position 1 se aur `7 2 7` position 6 se shuru hota hai. Dono ki shakal hai: naya, naya, do jagah pehle wala.

## Samasya samjho

- Variables me sirf repeat ka pattern matter karta hai.
- Keywords number ke roop me barabar hone chahiye.
- Jawab group ka size aur sabse bade groups me sabse pehli start hai.

> **Note:** Mapping one-to-one hai, to `1 2` aur `3 3` clones nahi hain.

## Hal tak pahuncho

### Example 1: window ke andar repeats

`6 6 1 6` lo, m = 4. Codes hain 0, 1, 0, 2. Ab pehla 6 hatao. Agla 6 pehla use ban jaata hai, to `6 1 6` ki row 0, 0, 2 hai.

**Kyun ye example?** Isse dikhta hai ki token jaane par window ke andar kaunsa code badalta hai.

### Brute force

Har snippet ke variables ko pehle use ke kram me number do aur barabar rows gino. Ye O(n · m) hai, m aadha n ho to karib 2.5 billion steps.

### Optimal

Har variable token ko window ke andar pichle use ki doori do, pichla use na ho to 0; keyword ko kisi bhi doori se bada number do. Do snippets tabhi clones hain jab rows barabar hon. Row ko absolute positions par polynomial hash ki tarah rakho. Slide par jaane wali value ghatao, us variable ke agle use ki value bhi ghatao kyunki wo 0 ban jaati hai, aur nayi value jodo. Position ka shift hatane ke liye base ki power se guna karo, phir hashes gino.

## Code likho

Input padho, `cloneGroup` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:largest-group-of-renamed-snipp-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Doori poori file ke liye ek baar nikaalna. Window ke bahar wala use na hone ke barabar hai.

**Naam badalne ko dooriyon me badlo, phir sirf wahi theek karo jo window badalti hai.**
