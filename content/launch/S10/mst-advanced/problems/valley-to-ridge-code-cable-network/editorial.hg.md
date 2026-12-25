## Samasya

**Valley aur ridge huts ko XOR kharche wali cables se jodo, sirf dono sides ke beech.**

```text
Input   Output
3 2     10
1 4 7
5 2
```

Pair 4 aur 5 ka kharcha 1 hai. Phir 7 aur 5 ka 2, 1 aur 2 ka 3, aur aakhri do groups jodne ke liye 1 aur 5 ka 4. Total 10 hai.

## Samasya samjho

- Sirf valley se ridge cables hoti hain.
- Har side 15000 huts par karib 2 * 10^8 cables hain.
- Total 32 bits se bada hota hai.

> **Note:** Barabar codes wali cable ka kharcha 0 hai.

## Hal tak pahuncho

### Example 1: dono sides par do clusters

Valley codes 0, 8 aur ridge codes 1, 9 lo. Saste cables 0-1 aur 8-9 hain, har ek 1 ke. Ye do groups hain. Unke beech sabse sasti cable 0-9 ya 8-1 hai, kharcha 9. Total 11.

**Kyun ye example?** Nearest partner ka ek round kaafi nahi; groups ko phir bhi jodna padta hai.

### Brute force

Saare valley aur ridge pairs likh kar Kruskal chalao. Karib 2 * 10^8 pairs hain.

### Optimal

Boruvka: har group doosre group tak apni sabse sasti cable leta hai, to har round me groups kam se kam aadhe hote hain. Valley code ke liye doosre group ke ridge hut ke saath sabse chhota XOR chahiye. Ridge codes ki binary trie banao aur valley codes ki doosri. Har round me har node par neeche se upar uske huts ka akela group, ya mixed, likho. Query apne bits ki taraf chalti hai aur doosra child tabhi leti hai jab paas wala poori tarah apne group ka ho.

## Code likho

Input padho, `xorCable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:valley-to-ridge-code-cable-net-run]]

Time complexity O(30 · (p + q) · log(p + q)) hai aur extra space O(p + q) hai.

Aam galti: ek set wale XOR sawaal ki tarah highest bit se split karna. Yahan ek aadhe me sirf valley huts ho sakte hain, jo aapas me nahi jud sakte.

**Graph chhupa ho to data structure se har group ki best bahar wali edge poochho.**
