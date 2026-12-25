## Samasya

**Do keys par surakshit sort kaise karein aur phir ek pair wale items jaldi kaise ginein?**

```text
Input   Output
4 3     2 3 1 4
2 5     3 2
7 9     1 1
2 1     -1 0
2 5
2 5
7 9
7 8
```

Sample 1 mein list hai wagons 2, 3, 1, 4. Pair 2 5 aakhri do jagah leta hai, pair 7 9 pehli jagah, aur 7 8 koi nahi.

## Samasya samjho

- Priority badi se chhoti, due chhoti se badi.
- `qsort` barabar items ka purana order nahi rakhta, isliye wagon number aakhri key hona chahiye.
- Sawaal sirf priority aur due dekhta hai.

> **Note:** barabar pairs sorted list mein ek lagatar tukda banate hain.

## Hal tak pahuncho

### Example 1: teen ka tukda

Sorted priorities 9, 4, 4, 4, 1 lo, sabka due same, aur 4 poochho. Pehli search range aadhi karte hue position 1 par rukti hai, yaani pehla item jo key se pehle nahi. Doosri search position 4 par rukti hai, yaani key ke baad ka pehla item. Ginti 4 minus 1, yaani 3.

**Kyun ye example?** kisi search ne tukde ka har item nahi dekha.

### Brute force

Har sawaal ke liye poori sorted list chalo aur gino. 30000 wagons aur 80000 sawaal par do arab se zyada comparisons hote hain.

### Optimal

`cmpKey` ko `(a > b) - (a < b)` pattern se likho, priority ke liye ulta. `cmpWagon` use call karta hai aur tie par numbers compare karta hai. Phir ek binary search key se pehle na aane wale pehle item ke liye, aur doosri key ke baad wale pehle item ke liye. Akela `bsearch` koi ek match deta hai, pehla nahi.

## Code likho

Input padho, `findRange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: `b - a` lautana; bahut door ki do values par result wrap hokar ulta sign deta hai.

**Compare karo, ghatao mat, aur tukde ke kinare dhoondho, sirf ek member nahi.**
