## Samasya

**Exchange offer ke saath Ravi ki saari bottles gino.**

```text
Input   Output
10 3    14
```

Ravi 10 peeta hai aur 10 khaali hain. 3 free milti hain aur phir 4 khaali hain. 1 aur milti hai aur phir 2 khaali hain, jo kaafi nahi. Kul 14.

## Samasya samjho

- `n` khareedi hui bottles ki ginti hai.
- `k` khaali bottles se ek free bottle milti hai.
- Free bottles bhi peene ke baad khaali ho jaati hain.

> **Note:** Offer baar-baar lag sakta hai, isliye ek division kaafi nahi.

## Hal tak pahuncho

### Example 1: ek chhoti picnic

7 bottles aur 4 wala offer lo. Wo 7 peeta hai aur 7 khaali hain. 4 de kar 1 free peeta hai, to 8 drinks, aur ab 4 khaali hain. Phir 4 de kar 9vi peeta hai, ab 1 khaali hai. Kul 9.

**Kyun ye example?** Doosra exchange sirf pehli free bottle ki wajah se hota hai.

### Brute force

Bottles ek-ek karke piyo aur khaali ki ginti rakho. Ginti k tak pahunche to unhe ek bhari bottle me badlo. Ye har ek drink ko simulate karta hai.

### Optimal

drunk aur empty dono ko n se shuru karo. Jab tak empty kam se kam k hai, k ghatao, nayi bottle ki khaali ke liye 1 jodo, aur drunk me 1 jodo. Loop rukne par drunk print karo.

## Code likho

Input padho, `totalSodas` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lemon-soda-empty-bottle-offer-run]]

Time complexity O(n / k) hai aur extra space O(1) hai.

Aam galti: sirf `n // k` free bottles jod kar ruk jaana.

**Jab tak rule lag sakta hai, use while se dohrao.**
