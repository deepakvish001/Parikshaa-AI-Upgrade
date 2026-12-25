## Samasya

**Har clipping ke liye slogan ki sabse lambi opening batao jis par wo khatam hoti hai.**

```text
Input      Output
abab       4 2 2 2
xababaab
4
1 5
4 5
6 8
2 8
```

Line `xababaab` me position 5 par sabse lambi opening `abab` hai. 4 se 5 wali clipping me sirf 2 letters hain, to wahan jawab border `ab` hai.

## Samasya samjho

- Sirf clipping ka right end aur uski lambai maayne rakhte hain.
- Ek hi position par khatam hone wali openings sabse lambi wali ke borders hain.
- Line kabhi nahi badalti.

> **Note:** Sabse lambi lambai ko `r - l + 1` par kaat dena galat hai: wo lambai `r` par khatam hone wali opening ho, ye zaroori nahi.

## Hal tak pahuncho

### Example 1: ek periodic slogan

Slogan `aaaaaab` lo aur ek line jo `aaaaaa` par khatam ho. Wahan state 6 hai, borders 5, 4, 3, 2, 1. Lambai 2 ki clipping ka jawab 2 hona chahiye. Period 1 hai, to ek hi jump 6 se seedha 2 par le jaata hai.

**Kyun ye example?** Borders par ek ek chalne me yahan chaar steps lagte hain aur worst case me 100000.

### Brute force

Sabse badi lambai se neeche tak har lambai try karo. 50000 clippings me har ek ke liye 100000 tak lambaiyan hoti hain.

### Optimal

Prefix function wali matching ek baar chalao aur har position par state `k` rakho. Lambai `lim` ki clipping ke liye border chain me utro jab tak `k ≤ lim` ho. Maano `d = k - pi[k]`. Agar `2d ≤ k`, to `k, k-d, k-2d, ...` `d + k % d` tak sab borders hain. `lim` us range me ho to `lim` se badi na hone wali sabse badi value par kudo. Warna `d + k % d` ke border par jao. Har jump `k` ko ek tay anupaat se chhota karta hai, to `O(log m)` jumps lagte hain.

## Code likho

Input padho, `clippingOpenings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:newspaper-clipping-ends-with-s-run]]

Time complexity O(n + m + q log m) hai aur extra space O(n + m) hai.

Aam galti: progression ko `d + k % d` ke neeche bhi chalaana, ya poore match ke baad fall back bhoolna.

**Periodic word ke borders arithmetic qataar me aate hain, to poori qataar ek baar me paar karo.**
