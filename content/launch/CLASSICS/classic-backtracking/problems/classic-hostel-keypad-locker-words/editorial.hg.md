## Samasya

**Dabayi gayi keys se banne wale saare words dictionary order me print karo.**

```text
Input   Output
23      ad
        ae
        af
        bd
        be
        bf
        cd
        ce
        cf
```

Pehli key a, b ya c ho sakti hai aur doosri d, e ya f. Har jodi ek word hai, to 9 words hain, sabse pehle `ad`.

## Samasya samjho

- Har key se theek ek letter milta hai, to har word `digits` jitna lamba hai.
- Keys 7 aur 9 par chaar letters hain, baaki sab par teen.
- Dictionary order ka matlab hai ki pehla letter sabse dheere badalta hai.

> **Note:** Words ki ginti har key ke letters ki ginti ka guna hai, zyada se zyada 4 ko 8 baar guna, yaani 65536.

## Hal tak pahuncho

### Example 1: keys 4 aur 5

Key 4 ke liye g chuno, phir key 5 ke liye j, k, l try karo: gj, gk, gl. g hatao, h chuno: hj, hk, hl. Phir i: ij, ik, il. Nau words, pehle se sorted.

**Kyun ye example?** Isse dikhta hai ki aakhri letter sabse tez badalta hai.

### Brute force

Words ko 0 se number do aur har number ko ek-ek key karke letters me badlo. Sahi hai, par recursion likhna aur badalna aasaan hai.

### Optimal

Ek tree socho. Level `i` par key `i` ka letter chunte hain. Tree me neeche jao aur raaste ke letters rakhte jao. Depth keys ki ginti ke barabar ho to raasta ek word hai. Wapas aate waqt aakhri letter hata do. Har key ke letters order me try hote hain, to words sorted nikalte hain.

## Code likho

Input padho, `keypadWords` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hostel-keypad-locker-w-run]]

Time complexity O(k · 4^k) hai aur extra space O(k), not counting the output hai.

Aam galti: har key ko teen letters dena, jisse keys 7 aur 9 ka ek letter kho jaata hai aur key 8 galat jagah se shuru hoti hai.

**Chuno, aage jao, wapas hatao.**
