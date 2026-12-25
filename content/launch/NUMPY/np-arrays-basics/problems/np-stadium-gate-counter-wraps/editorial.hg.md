## Samasya

**`int16` array limit ke aage jodne par kya dikhata hai, aur asli sum kaise milta hai?**

```text
Input             Output
1                 150 30000 -30536
3                 150 30000 35000
100 20000 30000   1
50 10000 5000
```

Sirf teesra gate 32767 paar karta hai: 30000 + 5000 hai 35000, aur machine -30536 dikhati hai, isliye `bad` 1 hai.

## Samasya samjho

- Inputs `int16` hain, to unka sum bhi `int16` hota hai.
- Do counts ka asli sum 65534 tak ja sakta hai, jise bada dtype chahiye.

> **Note:** array addition overflow hone par NumPy koi error nahi deta.

## Hal tak pahuncho

### Example 1: ek gate limit ke upar

Morning 32000 aur evening 1000 lo. Asli sum 33000 hai. `int16` mein ye sabse badi value 32767 se aage nikal gaya, isliye neeche se ginti hoti hai: 33000 - 65536 = -32536 dikhta hai. Pehle morning ko `int32` banao to 33000 milta hai.

**Kyun ye example?** wahi do numbers do alag answers dete hain, aur farak sirf dtype ka hai.

### Brute force

Jodiyon ko Python integers mein jodo aur ghooma hua value `(s + 32768) % 65536 - 32768` se nikalo. Ye sahi hai, par har gate par Python mein loop chalta hai.

### Optimal

Result ka dtype arrays ke dtypes se aata hai. Do `int16` arrays se `int16` result banta hai, aur jo value nahi samaati uske sirf neeche ke 16 bits bachte hain. Yahi machine hai. Sach ke liye jodne se pehle ek input par `astype(np.int32)` chalao; phir NumPy poora addition `int32` mein karta hai. Dono arrays compare karne se boolean array milta hai, aur uska `sum` kharab gates ginta hai.

## Code likho

Input padho, `gate_totals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `(morning + evening).astype(np.int32)` likhna. Sum pehle hi ghoom chuka hai, aur cast sirf galat number ko bade dabbe mein daalta hai.

**Pehle bada karo, phir jodo.**
