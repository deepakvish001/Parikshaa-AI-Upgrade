## Samasya

**1 se n tak numbers ki aisi ring banao jisme theek k padosi jodon ka sum odd ho.**

```text
Input   Output
3       1 2 3 5 7 4 6
7 4     -1
4 3     -1
3 0
```

n = 7 aur k = 4 me ring 1 2 3 5 7 4 6 ke chaar odd jode hain. k = 3 aur k = 0 wale cases ki koi ring nahi.

## Samasya samjho

- Do numbers ka sum tabhi odd hota hai jab ek odd ho aur doosra even.
- List ek ring hai, to aakhri aur pehla crate bhi padosi hain.
- Koi bhi sahi order chalega.

> **Note:** Ring ka ek chakkar lagao. Jitni baar odd se even par jaate ho utni hi baar wapas aate ho, to beeps even hote hain. Dono type maujood hain, to kam se kam 2.

## Hal tak pahuncho

### Example 1: chhoti belt par blocks

n = 8 aur k = 4 lo. Do odd blocks aur do even blocks chahiye. Odd block 1, even block 2, phir odd block 3 5 7 aur even block 4 6 8 lo. Border hain 1-2, 2-3, 7-4 aur 8-1.

**Kyun ye example?** Isse dikhta hai ki sirf blocks ke beech ke border ginte hain.

### Brute force

Odd aur even crates rakhne ka har tareeka try karke gino. Sau crates par tareeke bahut zyada ho jaate hain.

### Optimal

Ring me odd aur even blocks baari baari aate hain, aur har border ek beep hai. To k = 2m, jisme m odd blocks aur m even blocks. Even numbers sirf n // 2 hain, isse k ≤ 2·(n // 2). 1, 2, ..., k - 2 ek ek karke rakho, jisse har type ke m - 1 blocks bante hain. Phir bache saare odd, phir bache saare even. Ye O(n) hai.

## Code likho

Input padho, `beepRing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crates-in-a-ring-exact-beeps-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: aakhri aur pehle crate ka joda bhool jaana, aur odd k maan lena.

**Ring par do types ke beech badlaav hamesha even baar hota hai.**
