## Samasya

**Sabse badi total taakat wali bootiyan chuno jabki unke codes ka OR zyada se zyada `L` rahe.**

```text
Input       Output
4 10        12
8 2 12 10
5 6 9 1
```

Binary me `L` 1010 hai. Codes 1000, 0010 aur 1010 wali bootiyan iske andar rehti hain. Code 1100 pehle hi `L` se bada hai.

## Samasya samjho

- Limit number par hai, har bit par nahi: `L` 8 ho to code 7 manzoor hai.
- Ek baar bit tonic me aa gayi, to sirf manzoor bits wali bootiyan muft hain.
- Taakat positive hai, to har fit hone wali booti lo.

> **Note:** Total 32 bits se bada ho sakta hai, isliye 64-bit type lo.

## Hal tak pahuncho

### Example 1: limit 12

`L = 12` yaani 1100. Mask 1100 try karo: codes 4, 8 aur 12 fit hote hain. 8 wali bit band karke neeche bharo: 0111, jisme codes 1 se 7 aate hain. 4 wali bit band karke neeche bharo: 1011. Bas ye teen masks chahiye.

**Kyun ye example?** Isse dikhta hai ki chhote number me aisi bits ho sakti hain jo `L` me nahi.

### Brute force

Bootiyon ke saare sets try karo. 12 bootiyon tak theek, 40000 ke liye namumkin.

### Optimal

Aakhri code socho. Ya to usme sirf `L` ki bits hain, ya wo kisi aur tareeke se chhota hai: jis sabse oonchi bit par dono alag hain, wahan `L` me 1 aur code me 0 hai. Us bit ke upar code `L` ke andar rehta hai, aur neeche kuch bhi chalega. To har manzoor code zyada se zyada 31 masks me se kisi ek me fit hota hai. Mask khud manzoor hai, to har mask ke liye fit bootiyan jodo aur best rakho.

## Code likho

Input padho, `bestStrength` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tonic-code-under-doctor-limit-run]]

Time complexity O(30 · n) hai aur extra space O(1) hai.

Aam galti: har booti ke liye `code[i] <= L` check karna. Codes 4 aur 2 dono 5 se chhote hain, par milkar 6 bante hain.

**Number par limit kuch masks ban jaati hai: wo pehli bit chuno jahan tum neeche jaate ho.**
