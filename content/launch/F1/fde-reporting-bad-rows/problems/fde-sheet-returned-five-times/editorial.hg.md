## Samasya

**Ek row mein jo kuch galat hai, sab batao, taaki school ek hi baar mein theek kar de.**

```text
Input
2
[{"name": "Asha Rawat", "class": "6", "age": "11", "phone": "9000000001"}, {"name": "Imran Ali", "class": "VI", "age": "11 yrs", "phone": "90000"}]
[{"name": "Lobsang", "class": "3", "age": "14", "phone": "9000000002"}]

Output
[[], ["class not 1 to 12", "age not a number", "phone not 10 digits"]]
[["age does not fit class"]]
```

Imran ki row mein class Roman letters mein hai, age ke saath ek shabd hai aur phone chhota hai. Jawab teeno batata hai. Lobsang ke har cell alag se theek hain, par 14 to 3 + 8 se zyada hai.

## Samasya samjho

- Khaali cell ki ek hi galti hai, `no age`; saath mein `age not a number` nahi.
- Aakhri rule do cells ko jodta hai, isliye use do sahi number chahiye.
- `07` sahi class hai, kyunki digits se bana hai aur 7 hai.

> **Note:** Yahi list baad mein poori sheet ki report banati hai, isliye iske shabd har upload mein wahi rehne chahiye.

## Hal tak pahuncho

### Example 1: gaon ke school ki ek line

Naam bhara hai, class `9`, age `12`, phone khaali. Naam theek. 9 ek class hai. 12 ek number hai. Phone se `no phone` milta hai. Phir 9 + 4 yaani 13, aur 12 usse kam hai, isliye `age does not fit class` bhi judta hai. Do galtiyan, ek jawab.

**Kyun ye example?** Ye dikhata hai ki phone ki galti baaki do cells ka milaan band nahi kar sakti.

### Brute force

Aathon galtiyon ko haan ya na wale sawaal banao, aur jinka jawab haan ho unke naam rakho. Padhne mein lamba hai par galat hona mushkil, aur har letter ek baar dekha jaata hai.

### Optimal

Pehle chaaron cells saaf karo. Table ke kram mein chalo: khaali, warna galat, warna sahi. Ek hi list mein jodo aur beech mein return mat karo. Class aur age ko number rakho, ya galat hon to `None`. Ant mein dono hon to milao.

## Code likho

Input padho, `row_faults` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) per row, c characters hai aur extra space O(1) hai.

Aam galti: Pehli galti par function se nikal jaana. Code chhota hota hai, aur headmistress paanch baar upload karti hain.

**Pehle sab jama karo, return ek baar karo.**
