## Samasya

**Insaan ke check karne ke liye `b` photos chuno: sabse zyada shak wali pehle, par do milti julti nahi, jab tak koi aur raasta ho.**

```text
Input             Output
1                 2 1 3
4 3 2 2 3
500 450 50 0 0
480 460 60 1 1
700 200 100 5 1
400 300 300 4 1
```

Photo 1 ka margin sabse chhota hai, 20. Agli photo 0 hai par wo lagbhag 1.41 door hai, 3 se paas. Photo 3 theek 3 door hai, isliye doosri wahi hai, aur dono pehle chakkar se aayin.

## Samasya samjho

- Margin do sabse achhe chances ko compare karta hai, sabse achhe ko 1000 se nahi.
- `d` ke barabar distance chalti hai.
- Doosre chakkar mein li gayi photos jawab mein sabse aakhir mein aati hain.

> **Note:** Sirf shak se chuna hua batch aksar ek hi photo kai baar hota hai. Distance ka rule utne hi paise mein zyada nayi baat sikhata hai.

## Hal tak pahuncho

### Example 1: sadak par teen photos

Jagah 0, 1 aur 6, margin 10, 20 aur 30, `b` = 2, `d` = 4. 0 wali photo lo. 1 wali bahut paas hai. 6 wali 6 door hai, isliye use lo.

**Kyun ye example?** 1 wali zyada shak wali photo ek saaf photo se haar jaati hai, aur rule ka poora matlab yahi hai.

### Brute force

Line ki har photo ke liye li gayi photos aur unke coordinates par loop chalao. 20,000 photos, 1200 li gayi aur 6 coordinates par ye plain Python mein 144 million steps hain.

### Optimal

Li gayi photo ke bahut paas hona kabhi khatam nahi hota, isliye use ek hi baar tay kar sakte ho. Line ke kram mein array `allowed` rakho. Pehli allowed photo lo, usse saari photos ki squared distance ek saath nikalo, aur `d * d` se kam wali band kar do. Squares mein kaam karo: wo whole numbers hain, isliye "theek d" root se kabhi nahi bigadta.

## Code likho

Input padho, `photos_to_ask` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + n b k) hai aur extra space O(n k) hai.

Aam galti: Sirf sabse nayi photo se distance dekhna. Tab kisi purani photo ke bagal wali photo andar aa jaati hai.

**Shak se sort karo, phir har li gayi photo apne padosiyon ko bahar kar de.**
