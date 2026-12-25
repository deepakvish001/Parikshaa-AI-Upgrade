## Samasya

**Chune hue byte order mein padhe gaye `k` lagataar chaar-byte records ka jod kya hai?**

```text
Input      Output
4 2        16909060
01020304   67305985
B 0 1
L 0 1
```

Tape mein bytes 1, 2, 3, 4 hain. Order B pehle byte ko sabse upar rakhta hai, jawab 16909060. Order L use sabse neeche rakhta hai, jawab 67305985.

## Samasya samjho

- Record kisi bhi byte se shuru ho sakta hai, sirf 4 ke multiple se nahi.
- Ek sawaal ke records overlap nahi karte: agla 4 byte baad shuru hota hai.

> **Note:** tape par `uint32_t` pointer cast machine ka order follow karega aur misaligned bhi ho sakta hai.

## Hal tak pahuncho

### Example 1: ek record padhna

Bytes 0A 00 00 01 lo. Order B mein value hai 10 guna 2 ki power 24, plus 1. Order L mein aakhri byte upar jaata hai: 1 guna 2 ki power 24, plus 10, yaani 16777226. Har byte pehle `uint32_t` banta hai aur phir shift hota hai, isliye upar wala bit kabhi `int` ke sign mein nahi girta.

**Kyun ye example?** wahi code har computer par wahi number deta hai.

### Brute force

Har sawaal ke liye `k` records ek ek karke jodo. 30000 records tak ke 40000 sawaal matlab ek arab se zyada additions.

### Optimal

Order B ki ek table aur order L ki ek table banao. Entry `i` hai `i` wala record plus entry `i - 4`, yaani same remainder wale `i` tak ke saare records ka jod. Sawaal ka jawab aakhri record wali entry minus pehle record se theek pehle wali entry. Jod 64 bits mein rakho.

## Code likho

Input padho, `word_at` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: seedhe `unsigned char` ko 24 se shift karna, ya tape ko integer pointer se padhkar machine ke order par bharosa karna.

**Shifts values ki baat karte hain, memory ke layout ki kabhi nahi.**
