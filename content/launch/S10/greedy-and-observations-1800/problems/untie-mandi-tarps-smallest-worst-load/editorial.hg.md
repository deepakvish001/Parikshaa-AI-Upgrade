## Samasya

**Band karne ka aisa order chuno ki kisi ek maalkin ka sabse bhaari bojh kam se kam ho.**

```text
Input   Output
3 3     11
1 2 3
1 2 4
2 3 5
1 3 6
```

Stall 3 ka shuru ka bojh 14 aur stall 1 aur 2 ka 11 hai, to koi na koi kam se kam 11 uthayega, aur pehle stall 1 band karke theek 11 milta hai.

## Samasya samjho

- Stall ka bojh = apni sabzi + usse abhi bandhi chadarein.
- Jo chadar le jaayi gayi wo doosre sire ke liye ginti me nahi.
- Har chadar theek ek baar uthti hai.

> **Note:** Doosre stalls band hone par bojh sirf ghat sakta hai. Poora proof isi baat par khada hai.

## Hal tak pahuncho

### Example 1: ek beech ka stall aur do saathi

Stalls par 0, 0 aur 0 kilo. Chadar 1-2 ka wazan 8 aur 1-3 ka 8. Stall 1 ka bojh 16, baaki 8. Stall 2 band karo (8). Stall 1 ghatkar 8 ho gaya. 1 band karo (8), phir 3 (0). Jawab 8 hai, 16 nahi.

**Kyun ye example?** Isse dikhta hai ki bhaari stall ko padosiyon ke jaane ka wait karna chahiye.

### Brute force

Har order aazmao aur saare bojh nikaalo. Ye 20000 factorial orders hain, kabhi khatam nahi honge.

### Optimal

Jis stall ka abhi ka bojh sabse kam hai use band karo, phir uske padosiyon ka bojh ghatao. Maano is process me sabse badi value `L` pehli baar tab aati hai jab kuch stalls khule hain. Unme se har ek ka bojh aapas me kam se kam `L` hai. Kisi bhi order me unme se koi ek pehle band hoga aur itna uthayega, to `L` se behtar kuch nahi. Min heap lo, bojh ghatne par naya pair daalo, aur band ho chuke stall skip karo.

## Code likho

Input padho, `worstLoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:untie-mandi-tarps-smallest-wor-run]]

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: shuru ke bojh se ek baar sort kar dena. Har closing ke baad bojh badalta hai, isliye order chalte-chalte banana padta hai.

**Jab ek cheez hatane se baaki ka sirf fayda ho, to sabse sasti wali pehle hatao.**
