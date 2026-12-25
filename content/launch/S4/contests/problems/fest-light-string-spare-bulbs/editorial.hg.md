## Samasya

**Har wo bulb hatao jiske left aur right dono taraf uska colour ho, aur jo bache use print karo.**

```text
Input     Output
abacaba   abcba
```

Colour `a` chaar baar aata hai, to beech ke do bulbs hat jaate hain. `b` do baar aur `c` ek baar hai, to wo rehte hain.

## Samasya samjho

- Left aur right wale bulbs door bhi ho sakte hain, sirf padosi nahi.
- Saare spare bulbs original string par tay hote hain aur ek saath hatte hain.
- Jo colour ek ya do baar aata hai uska kuch nahi hatta.

> **Note:** Ek colour me, sabse left wale ko chhodkar har bulb ke left me wahi colour hai, aur sabse right wale ko chhodkar har bulb ke right me.

## Hal tak pahuncho

### Example 1: beech me ek colour

`pqqqp` lo. Teen `q` bulbs positions 2, 3 aur 4 par hain. Sirf beech wale ke dono taraf `q` hai. Result `pqqp` hai.

**Kyun ye example?** Isse dikhta hai ki colour ke dono bahari bulbs rehte hain, chahe wo spare bulb se chipke hon.

### Brute force

Har bulb ke liye poora left aur right hissa dekho. 200000 bulbs par ye billions of steps le sakta hai.

### Optimal

Yaani har colour ka theek pehla aur aakhri bulb bachta hai. Word par ek baar chalo aur har letter ki pehli aur aakhri position rakho. Doosri baar chalo aur letter tabhi rakho jab current position in do me se ek ho. Letters sirf 26 hain, isliye do chhote arrays kaafi hain.

## Code likho

Input padho, `keptBulbs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-light-string-spare-bulbs-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har colour ka sirf ek bulb rakhna, ya sirf do padosiyon ko dekhna.

**Jab niyam dono taraf ke baare me poochhe, to aksar pehli aur aakhri occurrence jawab de deti hai.**
