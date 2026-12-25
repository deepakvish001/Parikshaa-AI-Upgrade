## Samasya

**Rooms ke tree me kettles kharido taaki har room ko chai mile, har kettle zyada se zyada k padosiyon ko de, aur kharcha sabse kam ho.**

```text
Input        Output
4 2          11
10 1 10 10
1 2
2 3
2 4
```

Room 2 ki kettle bahut sasti hai, lekin teen padosiyon ke liye sirf do jagah hain, to ek padosi apni kettle kharidta hai, aur total 11 hai.

## Samasya samjho

- Bina kettle wala har room theek ek padosi ki jagah leta hai.
- Kettle wale room ko doosre ki madad kabhi nahi chahiye.
- Ek hi room ho to jawab uska kharcha hai.

> **Note:** Limit hi ise simple covering se alag banati hai: chune hue room ko ab chunna padta hai ki kin padosiyon ko de.

## Hal tak pahuncho

### Example 1: beech me sasti kettle, ek jagah

Teen rooms ek line me, prices 8, 1, 8 aur `k = 1`. Beech ki kettle ek end ko deti hai, aur doosra end apni kharidta hai: 1 + 8 = 9.

**Kyun ye example?** Isse dikhta hai ki ek sasti kettle hamesha apna poora aas paas cover nahi kar sakti.

### Brute force

Rooms ka har set try karo aur phir baaki rooms baanto. 2^30000 sets hain.

### Optimal

Tree ko root karo. Har room ke chaar kharche rakho: `own`, kettle ke saath aur k tak children; `spare`, kettle ke saath lekin sirf k-1 children, kyunki parent ek jagah lega; `child`, bina kettle, chai child se; `parent`, bina kettle, parent ka intezaar. Is room ki madad ke bina child ka kharcha uske own aur child me chhota hai. Use chai dene par wo kharcha minus uski parent value bachta hai. Kettle sabse badi positive bachat leti hai. Jise child se chai chahiye, wo ek child ko spare banane ka sabse chhota extra kharcha jodta hai.

## Code likho

Input padho, `cheapestKettles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-kettle-rooms-limited-ne-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: kettle ko k children bhi dena aur parent bhi.

**Capacity ho to children ki bachat sort karo aur best wali rakho.**
