## Samasya

**Friendly padosiyon ko swap karke sabse chhoti line batao.**

```text
Input       Output
5 3 2       1 1 3 2 3
3 2 1 3 1
2 1
1 3
```

Kind 1 sabko paar kar sakta hai, to uski dono baskets aage aati hain. Baaki 3, 2, 3 hain aur isi order me rehti hain.

## Samasya samjho

- Jo do baskets friendly nahi, unka order kabhi nahi badalta.
- Dosti aage nahi badhti: 1 ki 2 se aur 2 ki 3 se dosti 1 aur 3 ke baare me kuch nahi kehti.
- Pair dono taraf chalta hai.

> **Note:** Kabhi chhoti basket ko raasta dene ke liye kisi basket ko pehle hatna padta hai.

## Hal tak pahuncho

### Example 1: pehle kharab dikhne wala swap

Line 3 1 2 hai, aur kind 2 ki dosti 1 aur 3 dono se hai. Kind 1 aur 3 friendly nahi. Shuru me koi swap chhote kind ko aage nahi laata: 3 aur 1 swap nahi ho sakte, aur 1 2 pehle se order me hai. Phir bhi 1 aur 2 swap karne se 3 2 1 banta hai, aur phir 3 aur 2 se 2 3 1, jo 3 1 2 se chhota hai.

**Kyun ye example?** Sirf behtar banane wale swaps karne wala tareeka pehli line par hi ruk jaata hai.

### Brute force

Swaps se banne wali har line explore karo. Aisi lines ki ginti factorial ki tarah badhti hai.

### Optimal

Unfriendly pairs apna order rakhte hain, aur unhe maanne wala har order swaps se ban sakta hai. To koi basket agli ho sakti hai jab uske pehle koi bachi unfriendly basket na ho. Sirf har kind ki pehli bachi basket hi ho sakti hai. Har kind ki positions queue me rakho. Har step par 1 se m tak kinds dekho: kind x open hai agar har unfriendly kind ka head x ke head ke peeche ho. Sabse chhota open kind lo. Ek hamesha open hota hai: sabse left wali basket.

## Code likho

Input padho, `bestLine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:friendly-baskets-swap-row-run]]

Time complexity O(n · m²) hai aur extra space O(n) hai.

Aam galti: chhoti basket ko sirf tab aage bubble karna jab abhi achha dikhe. Wo aisi lines chhod deta hai jinme ghoom kar jaana padta hai.

**Poocho kaunse pairs apna order rakhte hain, phir sabse chhota free element lo.**
