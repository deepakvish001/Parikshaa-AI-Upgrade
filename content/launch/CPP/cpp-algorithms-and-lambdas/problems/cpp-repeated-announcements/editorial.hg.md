## Samasya

**Barabar padosi calls ke har silsile mein se ek call kaise rakhein?**

```text
Input   Output
5       1
12 1    4
12 1    12 1
12 2    12 2
30 1    30 1
12 2    12 2
```

Doosri call pehli jaisi hai aur hat jaati hai. Platform 2 wali call apne pehle wali se alag hai, aur aakhri do bhi, isliye chaar calls bachti hain.

## Samasya samjho

- Sirf saath saath khadi calls compare hoti hain.
- Dono fields milne chahiye.
- Vector khud chhota hona chahiye.

> **Note:** `unique` items khiskata hai; size sirf `erase` badalta hai.

## Hal tak pahuncho

### Example 1: teen baar daba button

Calls lo (3,1), (3,1), (3,1), (5,2), (3,1). `unique` (3,1) rakhta hai, do copies chhodta hai, (5,2) aur phir (3,1) rakhta hai, unhe aage khiskakar. Wo teesri rakhi call ke baad ki jagah return karta hai. Uske peeche do bache hue items hain, jinhe `erase` kaat deta hai. Do calls hati.

**Kyun ye example?** ek hi call doosri ke dono taraf hai, aur dono rehti hain.

### Brute force

Vector par chalo aur har repeat par `erase` call karo. Har erase baad ke saare items khiskata hai, isliye ek lakh calls wale atke button mein arbon moves lagte hain.

### Optimal

`std::unique` ek baar chalta hai. Jo item aakhri rakhe item se alag ho use aage copy karta hai aur naye logical end ka iterator return karta hai. `Call` mein `==` nahi hai, isliye train aur platform compare karne wala lambda do. Us iterator se `end()` tak ki doori hati calls ki ginti hai; erase se pehle nikaalo, phir `calls.erase(last, calls.end())` karo.

## Code likho

Input padho, `removeRepeats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: pehle sort karna, ya dekhi hui calls ka set rakhna. Dono baad wala asli announcement bhi phenk dete hain.

**`unique` jama karta hai, `erase` hataata hai, aur compare sirf padosi hote hain.**
