## Samasya

**Itne lambe amounts jodo jo kisi number type me nahi aate, aur ek paisa bhi na khoye.**

```text
Input    Output
3        1025.25
48.75
6.50
970.00
```

Teen bills 4875, 650 aur 97000 paise hain. Inka jod 102525 paise hai, jo 1025.25 likha jaata hai.

## Samasya samjho

- Har amount me dot ke baad theek do digits hain, to dot hatane se paise milte hain.
- Ek akela amount 100000 characters tak ka ho sakta hai.
- Zero total ko `0.00` print karte hain.

> **Note:** Machine ke decimal numbers value ko round kar dete hain, aur 64-bit numbers overflow ho jaate hain. Digits khud sambhalne padte hain ya big number type lena padta hai.

## Hal tak pahuncho

### Example 1: columns ke paar carry

9.90 aur 0.15 lo, yaani 990 aur 015 paise. Column 0: 0 + 5 = 5. Column 1: 9 + 1 = 10, 0 likho carry 1. Column 2: 9 + 0 + 1 = 10, 0 likho carry 1. Phir aakhri 1 likho. Total 10.05 hai.

**Kyun ye example?** Carry do jagah tak jaata hai aur naya digit banta hai, aur haath se likhe code me yahin galti hoti hai.

### Brute force

Har amount ko bada poora number banao aur jodo. Ye sahi hai, par bahut lambe numbers ko baar baar badalna aur jodna length ke square jitna mehenga hai, aur kai languages me aisa type hota hi nahi.

### Optimal

Har digit ki jagah ke liye ek counter rakho. Har amount ko daayein se padho aur digits counters me jodo. Koi counter 9 guna 50000 se aage nahi jaata, to aaram se fit hota hai. Aakhir me daayein se chalo: `value % 10` likho, `value // 10` carry karo, aur carry bacha ho to chalte raho. Aage ke extra zeros hatao, teen digits bachakar, aur dot wapas lagao.

## Code likho

Input padho, `dayTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:counter-slips-exact-day-total-run]]

Time complexity O(total length) hai aur extra space O(longest amount) hai.

Aam galti: har bill ke baad poora total update karna. Ek bahut lambe bill aur hazaaron chhote bills par ye arbon steps hain.

**Pehle column ke hisaab se jodo, carry aakhir me ek baar karo.**
