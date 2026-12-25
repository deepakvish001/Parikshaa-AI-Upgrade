## Samasya

**Sabko order mein lagaye bina middle time aur dono total gaps kaise nikaalen?**

```text
Input            Output
5                62 6 12
62 58 71 60 65
```

Order mein times 58 60 62 65 71 hain, to middle 62 hai. Do tez runners 4 aur 2 aage hain, do dheeme 3 aur 9 peeche.

## Samasya samjho

- List lane order mein hai, speed order mein nahi.
- `n` even ho to middle place dono mein se baayin wali hai.
- Sums ko side ke andar ke order se farak nahi padta.

> **Note:** sirf middle place ki value aur dono groups maayne rakhte hain.

## Hal tak pahuncho

### Example 1: tie wali even ginti

8 2 6 2 lo. Place `(4 - 1) / 2 = 1` chahiye. `nth_element` place 1 par ek 2 chhodta hai, doosra 2 usse pehle, aur 8 aur 6 baad mein kisi bhi order mein. To `ahead` 0 hai aur `behind` 6 + 4 = 10.

**Kyun ye example?** ginti even hai, value repeat hai aur ek side ka order tay nahi.

### Brute force

Sab sort karo aur place `k` padho. Sahi hai aur pass hota hai, par sawaal se kahin zyada order karta hai. Bache hue mein se sabse chhota ek ek karke chunna usse bahut bura hai aur 80000 runners ke liye bahut slow.

### Optimal

`nth_element(first, first + k, last)` range ko aise sajata hai ki position `k` par wahi aaye jo sort karne par aata. Usse pehle kuch bada nahi aur baad mein kuch chhota nahi. Average time linear hai. Phir baayin side par `mid - t` aur daayin par `t - mid` jodo. Har sum hazaaron million tak ja sakta hai, isliye dono `long long` hain.

## Code likho

Input padho, `middleReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: place `n / 2` lena, jo even ginti mein ek step aage chala jaata hai, ya kisi side ko sorted maan kar print karna.

**Jab ek position aur uski do sides chahiye, to sort mat karo.**
