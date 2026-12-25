## Samasya

**Jab balances `int` ki poori range mein kahin bhi ho sakte hain, to accounts balance se kaise lagaoge?**

```text
Input   Output
3       2 5 8
8 50    2 8
2 -10
5 50
```

Account 2 par udhaar hai, wo pehle aata hai. Accounts 8 aur 5 dono mein 50 hain, to chhota id 5, 8 se pehle aata hai.

## Samasya samjho

- Comparator ke jawab ka sirf sign matter karta hai, size nahi.
- Fields `int` hain, to unka fark `int` mein fit ho ye zaroori nahi.

> **Note:** barabar balance yahan draw nahi hai, ids faisla karte hain.

## Hal tak pahuncho

### Example 1: do door ke balances

1500000000 ko -1500000000 se compare karo. Asli fark 3000000000 hai, jo sabse bade `int` se zyada hai. `int` mein ye ghoom kar -1294967296 ban jaata hai, negative number, to ameer account udhaar wale se pehle lag jaata. `Integer.compare` 1 deta hai, jo sahi hai.

**Kyun ye example?** values aam `int` hain, par unka fark nahi.

### Brute force

Baar baar bacha hua sabse kam account chuno, pehle balance phir id dekh kar. Sahi hai, par 20000 accounts ko kareeb 200 million baar dekhna padta hai.

### Optimal

Sort ko kareeb n log n comparisons chahiye. Har comparison pehle balances par `Integer.compare` call karta hai, jo sirf poochta hai ki chhota kaun hai aur kabhi subtract nahi karta. Agar 0 mile to ids isi tarah compare karo. Yahi comparator `Collections.min`, `Collections.max` aur `sort` teeno mein chalta hai.

## Code likho

Input padho, `byBalance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: fark ko `long` mein nikal kar wapas `int` mein cast karna; cast upar ke bits phenk deta hai aur sign phir bhi galat ho sakta hai.

**Compare karo, subtract kabhi nahi.**
