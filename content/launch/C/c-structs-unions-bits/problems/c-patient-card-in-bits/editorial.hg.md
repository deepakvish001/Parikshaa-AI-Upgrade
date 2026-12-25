## Samasya

**Chhote fields wala card kaise rakhein aur use fixed layout wale ek number mein kaise badlein?**

```text
Input     Output
58025 2   41 5 0 0 7 58025
D 1       41 5 0 0 0 681
A 90      3 5 0 0 0 643
```

Code 58025 hai 41 plus 5 ko 7 shift plus 7 ko 13 shift. Ek drip jodne se 7 se 0 hota hai, aur 41 plus 90 mein sirf 3 bachta hai.

## Samasya samjho

- Code mein har field ki jagah table se milti hai.
- Members ko program khud badalta hai, isliye unki width result tay karti hai.

> **Note:** compiler bit fields ko kisi bhi order mein rakh sakta hai, isliye struct ko byte by byte code mein copy mat karo.

## Hal tak pahuncho

### Example 1: overflow hone wala field

Code 0 se shuru karo aur ward 18 set karo. Field mein 4 bits hain, 2 bachta hai. Code hai 2 ko 7 shift, yaani 256. Phir drips mein 9 jodo: 3 bits mein 1 bachta hai, aur code 8192 badh kar 8448 ho jaata hai.

**Kyun ye example?** isme kaatna aur shift karna dono dikhte hain.

### Brute force

Paanch normal `unsigned` members rakho aur har badlav ke baad `%= 128` likho. Har badlav wali jagah par wo line chahiye, aur yahan badlav us code mein hain jise tum edit nahi kar sakte.

### Optimal

`w` width ka unsigned bit field value ko 2 ki power `w` se modulo rakhta hai, ye C standard tay karta hai. Isliye koi bhi badle, members sahi rehte hain. Memory mein bit fields ka layout compiler par chhoda gaya hai, isliye `packCard` har member ko table wali jagah par shift karke `|` se jodta hai. `unpackCard` right shift karke 127, 15, 1, 1 aur 7 se mask karta hai.

## Code likho

Input padho, `packCard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: normal members use karna, ya ye maan lena ki struct ka memory layout table jaisa hoga.

**Values ki limit bit fields se lagao aur layout shift se tay karo.**
