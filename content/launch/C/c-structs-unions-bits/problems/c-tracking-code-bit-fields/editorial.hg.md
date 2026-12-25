## Samasya

**Paanch chhoti values 32 bits mein kaise rakhein aur ek baar mein ek badlein?**

```text
Input           Output
3 2 0 1 100 1   33557650
E 0             33557658 2 1 1 100 1
T 9             33557657 1 1 1 100 1
G 1048575       33557625 1 1 1 99 1
```

Shuru ka code `2 + 16 + 3200 + 33554432` hai. Har command sirf apne bits badalti hai, isliye baaki fields pehle jaisi print hoti hain.

## Samasya samjho

- Har field ki ek shuruaati position aur width hai.
- Field se bada value apne upar ke bits kho deta hai.
- Memory mein C bit field ka layout fixed nahi, isliye number khud banana padta hai.

> **Note:** bit 31 `zone` ka hai, isliye saare shifts `unsigned` values par hain.

## Hal tak pahuncho

### Example 1: ek byte mein do fields

3 bit aur 5 bit ki value ek number mein rakho: `x = a | b << 3`. `a = 5` aur `b = 2` par `x = 21`. `b` ko 7 karne ke liye `x & 7` se uske bits saaf karo, 5 milta hai, phir `7 << 3` OR karo, 61 banta hai.

**Kyun ye example?** saaf kiye bina `b` ke purane bits mile reh jaate.

### Brute force

Paanch alag variables rakho aur guna karke number banao. Saaf hai, aur check ke liye accha.

### Optimal

`unpack` right shift aur mask karta hai. `pack` `unsigned` mein cast karke left shift aur OR karta hai. `apply` unpack karke nayi value bit field mein rakh sakta hai aur phir pack kar sakta hai: unsigned bit field language ke rule se sirf neeche ke bits rakhta hai, to ghoomna muft mein milta hai. Number par seedhe masks lagana bhi utna hi sahi hai.

## Code likho

Input padho, `apply` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `grams` ko poore number par jodna, jahan carry `zone` mein chadh jaata hai.

**Saaf karo, mask karo, shift karo, OR karo.**
