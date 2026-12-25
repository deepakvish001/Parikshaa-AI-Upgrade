## Samasya

**Batao ki dono khareedaar sabse achha khelen to Lata kitna aage khatam karti hai.**

```text
Input   Output
3       -2
3 9 4
```

Ghade 3, 9, 4 hain. Koi bhi pehli chaal 9 ko sire par chhod deti hai, to Gopal use leta hai. Lata baaki do me se bada pehle leti hai aur 9 ke muqable 7 par khatam karti hai, yaani lead -2.

## Samasya samjho

- Sirf sire wale do ghade liye ja sakte hain, isliye bache ghade hamesha ek row banate hain.
- Jawab totals ka fark hai, Lata ka total nahi.
- Negative jawab ka matlab Gopal aage hai.

> **Note:** Dono khareedaar aage ki sochte hain. Koi bhi bas bada ghada nahi uthata.

## Hal tak pahuncho

### Example 1: bade sire ke peeche jaal

2, 1, 20, 4 lo. Bada sira 4 hai, par use lene par Gopal ko 20 dikh jaata hai. Pehle 2 lene par 1, 20, 4 bachte hain. Gopal ko 1 ya 4 lena padta hai, aur phir Lata 20 leti hai. To chhota ghada hi sahi pehli chaal hai.

**Kyun ye example?** Isse dikhta hai ki abhi ki sabse achhi chaal is par tikki hai ki wo aage kya kholti hai.

### Brute force

Har baari me dono sire aazmaao aur har game khelo. Ye karib 2 ki power n games hain, 1000 ghadon ke liye namumkin.

### Optimal

Maano `best(i, j)` wo sabse badi lead hai jo baari wala ghadon `i` se `j` tak se le sakta hai. Left ghada lene par use `v[i]` milta hai aur phir saamne wala `best(i+1, j)` se aage hota hai, to nateeja `v[i] - best(i+1, j)` hai. Right ghade ka bhi yahi haal hai. Bada lo. `i` ko right se left ek row me bharo.

## Code likho

Input padho, `potLead` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:potter-shelf-two-buyers-lead-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: do totals rakhna aur sirf apna badhana; ek fark hi kaafi hai aur aasaan bhi.

**Do khiladi wale range game me baari wale ki lead store karo.**
