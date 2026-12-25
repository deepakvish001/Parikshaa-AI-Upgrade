## Samasya

**Wo sabse chhota letter order batao jisme words ki list sorted ho, ya batao ki aisa koi order nahi.**

```text
Input   Output
4       dtacb
ta
tcd
ac
ab
```

Teen jodon se milta hai: a, c se pehle; t, a se pehle; c, b se pehle. d free hai, to order `dtacb` hai.

## Samasya samjho

- Jawab me sirf wahi letters aate hain jo panne par dikhte hain.
- Niyam do words ki pehli alag position se aata hai.
- `-1` dono case me hai: niyamon ka circle, ya apni shuruaat se pehle khada lamba word.

> **Note:** Sirf padosi words compare karna kaafi hai, kyunki list tab sorted hai jab har word agle ke baad na aata ho.

## Hal tak pahuncho

### Example 1: ek free letter wale words

Words `mo`, `mn`, `n` lo. Pehla joda doosre letter par alag hai, to o, n se pehle. Doosra joda pehle letter par alag hai, to m, n se pehle. m aur o dono free hain; m chhota hai, to wo pehle, phir o, phir n: `mon`.

**Kyun ye example?** Isme do free letters me chunna padta hai, isliye sabse chhote order wala niyam matter karta hai.

### Brute force

Letters ke saare orders try karo aur dekho ki panna sorted hai ya nahi. 26 letters ke karib 4·10^26 orders hain, to ye sirf bahut chhote inputs par chalta hai.

### Optimal

Padosi words ke har jode me pehli alag position dhoondo; wahan se ek letter se doosre tak ek arrow milta hai. Aisi position na ho aur pehla word lamba ho, to jawab `-1`. Phir letters ek ek karke rakho, har baar sabse chhota letter jis par kisi bache letter ka arrow na ho, aur uske arrows hata do. Letters bache hon par koi free na ho, to niyam circle banate hain. Letters sirf 26 hain, to asli kharch words padhne ka hai.

## Code likho

Input padho, `scriptOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-film-set-script-alphab-run]]

Time complexity O(L + k²), L total length, k ≤ 26 hai aur extra space O(k²) hai.

Aam galti: baad ki positions se bhi niyam lena. Pehle fark ke baad wale letters order ke baare me kuch nahi kehte.

**Sorted list pehle-baad ke niyamon ka set hai, aur topological sort niyamon ko order me badalta hai.**
