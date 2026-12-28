## Samasya

**Har khule cell aur move ke liye likho ki wo kis cell par kitne chance se khatam hota hai aur average mein kitne points deta hai.**

```text
Input                   Output
1                       7
3 3 0.2000 -1 10 -5 3   -1.000000 0.000000 0.100000 0.000000 0.100000 0.800000
.#H                     7.000000 0.800000 0.000000 0.000000 0.100000 0.100000
...                     -1.500000 0.800000 0.000000 0.000000 0.100000 0.100000
D.#
1 1 0
1 2 0
2 1 0
```

Beech wale cell se upar deewar hai. Isliye move ka apna 0.8 takkar hai, aur sirf 0.1 ki do slips cell badalti hain.

## Samasya samjho

- Deewar ko number nahi milta, isliye state number row guna width plus column nahi hai.
- Takkar par bhi `step` milta hai: wo bhi move hai, bas wahin khatam hota hai jahan shuru hua.
- Ghar aur naale ke points robot ke pahunchne par milte hain, uske baad kabhi nahi.

> **Note:** `P` ki har line ka jod 1 hona chahiye. Chhooti hui takkar pakadne ka ye jaldi wala test hai.

## Hal tak pahuncho

### Example 1: map ka ek kona

Robot upar baayein kone mein hai, `slip` 0.2, aur upar jaata hai. Upar 0.8 se takkar hai, baayein ki slip 0.1 se takkar hai, daayein ki slip 0.1 se chalti hai. To wo 0.8 + 0.1 = 0.9 se wahin rehta hai.

**Kyun ye example?** Do alag raste ek hi cell par khatam hote hain, yahi case aasaani se chhoot jaata hai.

### Brute force

Har sawaal ke liye teeno directions dobara dekho. Sawaalon ka jawab mil jaata hai, par learning program ko poori tables chahiye.

### Optimal

Map par ek baar chalo aur khule cells ko number do. Har road cell aur har move ke liye teen directions unke chances ke saath dekho. Agle cell ka number hai to robot wahan khatam hota hai, warna wahin jahan khada hai. Chance ko `P` mein aur chance guna pay ko `R` mein jodo. Ghar aur naale ke liye usi cell par 1 likho.

## Code likho

Input padho, `build_world` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N * N) hai aur extra space O(N * N) hai.

Aam galti: Row 0 mein `rows[r - 1]` padhna. Python bina error ke aakhri row de deta hai, aur robot map ke paar kood jaata hai.

**Poochho ki har direction sach mein kahan khatam hoti hai, phir jodo, overwrite kabhi mat karo.**
