## Samasya

**k Sundays ke baad har darwaze ka card batao, jab band kamre shaamil nahi hote.**

```text
Input               Output
6 1                 60 20 10 30 50 40
10 20 30 40 50 60
0 1 0 0 1 0
```

Khule kamre 1, 3, 4 aur 6 hain, jinme 10, 30, 40 aur 60 hai. Ek Sunday har card ko inme se agle kamre me le jaata hai, to kamra 1 ko 60 milta hai. Kamra 2 aur 5 ke paas 20 aur 50 rehte hain.

## Samasya samjho

- Band kamra hamesha apna card rakhta hai.
- Khule kamre aapas me ek circle banate hain.
- `k` kisi bhi array se bahut bada ho sakta hai.

> **Note:** Ho sakta hai koi khula kamra na ho, ya sirf ek ho. Tab kuch nahi badalta.

## Hal tak pahuncho

### Example 1: teen khule kamre aur lamba intezaar

Cards `7 8 9 5` lo, sirf kamra 3 band, aur `k = 7`. Khule kamron me 7, 8 aur 5 hain. Har 3 Sundays par wo wapas shuru wali jagah aa jaate hain, to 7 Sundays 1 jaise hain. Ek move 5, 7 aur 8 deta hai. Darwazon par `5 7 9 8` dikhta hai.

**Kyun ye example?** Hostel me 4 kamre hain par circle me 3, aur laaparwah solution yahi galti karta hai.

### Brute force

Har Sunday ke liye saare cards ek baar chalao. `k` `10^15` ke paas ho to ye kabhi khatam nahi hoga. Pehle `k` ko `k % m` kar do, tab bhi `m` tak moves bachte hain aur har move me `m` cards, yaani karib `4 · 10^10` steps.

### Optimal

Khule kamron ki positions `m` length ki list me rakho. Is list par ek Sunday ek-step rotation hai. `k` Sundays ke baad list ki jagah `i` wala card jagah `(i + k) % m` par hai. Cards copy karo, phir har khula card nayi jagah likho. Ye ek pass hai.

## Code likho

Input padho, `cardsAfter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:duty-cards-skip-closed-rooms-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: khule kamron ki ginti ke badle `k % n` lena, ya `m` 0 hone par usse divide karna.

**Chhodi gayi positions circle ke liye hain hi nahi: baaki positions ki list par kaam karo.**
