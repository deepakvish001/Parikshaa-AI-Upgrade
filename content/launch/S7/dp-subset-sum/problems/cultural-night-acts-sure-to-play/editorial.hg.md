## Samasya

**Wo acts batao jo theek `t` length wale har pick ke andar hain.**

```text
Input     Output
4 12      1
5 4 3 7   1
```

`t = 12` aur 5, 4, 3, 7 minute ke acts me picks 5+4+3 aur 5+7 hain. Act 1 dono me hai, aur koi act nahi.

## Samasya samjho

- Pakka act wo hai jise koi valid pick chhod nahi sakta.
- Koi pick hi na ho to jawab `-1` hai, 0 nahi.
- Barabar length se do acts ek nahi ho jate.

> **Note:** Sawal ulta karo: act `i` hata dein to kya `t` phir bhi ban sakta hai?

## Hal tak pahuncho

### Example 1: ek act jo sabko chahiye

Acts 6, 2, 3 aur 1 lo, `t = 9`. Picks 6+2+1 aur 6+3 hain. Act 1 ke bina baaki acts sirf 0 se 6 tak dete hain, to act 1 pakka hai. Act 2 ke bina 6+3 abhi bhi hai, to act 2 pakka nahi.

**Kyun ye example?** Ek act har pick me hai jabki baaki badle ja sakte hain, yahi poora idea hai.

### Brute force

Har pick banao aur common acts rakho. 200 acts par 2^200 picks dekhne padte hain.

### Optimal

Act `i` pakka hai jab baaki acts se `t` na bane. Baaki acts matlab `i` se pehle wale aur `i` ke baad wale. To har prefix ke ban sakne wale totals ek baar banao. Phir aakhri act se pehle tak chalo aur suffix ke totals rakho. Act `i` ke liye aisa `a` dhoondo ki `a` usse pehle wale prefix me ho aur `t - a` suffix me. Na mile to act pakka hai. Phir act ko suffix me jodo. Kul karib `n × t` steps lagte hain.

## Code likho

Input padho, `sureActs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cultural-night-acts-sure-to-pl-run]]

Time complexity O(n · t) hai aur extra space O(n · t) hai.

Aam galti: sirf ek pick bana kar uske saare acts ko pakka maan lena.

**Ek item hatana ho to usse pehle aur baad wale totals ko jodo.**
