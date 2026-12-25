## Samasya

**Function aise token numbers kaise de jo din badalne par bhi chalte rahein aur koi number na chhoote?**

```text
Input   Output
5       101
1 2     -1
1 0     102
1 3     5
2       103
1 1
```

2 aur 3 plates ke orders ko 101 aur 102 milte hain, 0 wale order ko `-1`, aur band hone ke baad agla token 103 hai.

## Samasya samjho

- Token sirf ek plate ya zyada par milta hai.
- Band karne se din ki plates reset hoti hain, token kabhi nahi.

> **Note:** yahan do ginti alag umar ki hain: ek roz shuru hoti hai aur ek kabhi nahi.

## Hal tak pahuncho

### Example 1: naye din par mana hua order

Din 6 plates ke order se shuru karo: token 101, plates 6. Band karo: 6 print karo aur plates 0. `-2` ka order aaya: `-1` do, kuch mat chhuo. Phir 1 plate ka order: token 102 aur plates 1.

**Kyun ye example?** isse dikhta hai ki na band karna aur na mana karna token counter ko hilata hai.

### Brute force

Saare valid orders ki list rakho aur har call par uski length lo. Number sahi aate hain par ek ginti ke liye sab kuch store hota hai.

### Optimal

`serve` ke andar `static int last = 100;` likho. Static local ek hi baar taiyar hota hai, pehle use se pehle, aur function return hone par value rakhta hai. Pehle order check karo, phir plates global mein jodo, phir `last` badha kar return karo. Global program ke saath share hota hai, jo use reset kar sakta hai.

## Code likho

Input padho, `serve` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: order check karne se pehle counter badhana, jisse mana hua student ek number kha jaata hai.

**Jo yaad ek function ki hai uske liye static local, aur jo data doosre bhi badlein uske liye global.**
