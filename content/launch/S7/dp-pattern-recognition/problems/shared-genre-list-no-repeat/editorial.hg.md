## Samasya

**Wo sabse lambi list dhoondo jo dono hall kaat kar bana sakein aur jisme padosi same na hon.**

```text
Input   Output
ABBA    3
ABAB
```

ABBA aur ABAB me ABA common hai. ABB jaisi lists me padosi same hain.

## Samasya samjho

- Kaatne se kram nahi badalta.
- Dono hall alag positions use kar sakte hain.
- Sirf result ke padosi matter karte hain.

> **Note:** Input me paas wali filmein result me door ho sakti hain, aur ulta bhi.

## Hal tak pahuncho

### Example 1: repeats jinhe todna padta hai

AACA aur ACAA lo. Common list AAA utni hi lambi hai jitni ACA, par sirf ACA allowed hai, to jawab 3 hai.

**Kyun ye example?** Barabar lambai ki do lists hain, aur sirf ek niyam maanti hai.

### Brute force

Har tarah se letters kaato. 700 filmon me 2^700 tareeke hain.

### Optimal

Ek list ki pehli `i` aur doosri ki `j` filmon ke liye paanch numbers rakho, har genre par khatam hone wali sabse lambi valid list. Ye `i − 1` ya `j − 1` wale jodon se aate hain. Agar dono filmon ka genre `g` hai, to `(i − 1, j − 1)` par kisi doosre genre par khatam list ek se badhkar `g` par khatam hoti hai.

## Code likho

Input padho, `longestShared` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shared-genre-list-no-repeat-run]]

Time complexity O(5 · |a| · |b|) hai aur extra space O(5 · |b|) hai.

Aam galti: pehle normal common subsequence nikaalna aur baad me saaf karna. Best valid list doosri filmein le sakti hai.

**Jab niyam padosiyon ko jodta ho, to aakhri chuni cheez yaad rakho.**
