## Samasya

**Khaali rating ka andaza isse lagao ki sabse milte critics ko film kaisi lagi, har critic ke apne average se naap kar.**

```text
Input     Output
1         2.14589803
4 4 1 2
1 2 3 0
2 4 5 5
5 3 1 1
4 0 5 3
0 3
```

Do critics jo aam taur par 4 dete hain, aise critic ki madad karte hain jo aam taur par 2 deta hai. Ek ko film 3 pasand aayi, ek ko nahi; zyada kareeb wale ka wazan thoda zyada hai, isliye andaza 2 se zara upar hai.

## Samasya samjho

- Critic ka average sirf bhare hue cells se banta hai.
- Madad karne wale ne film rate ki ho aur uski samaanta positive ho.
- Teen fallbacks: apna average, saare stars ka average, aur 1 se 5 tak ki kaat.

> **Note:** Jo critic sabko ek hi star deta hai uske saare deviations 0 hain. Aisa critic pasand ke baare mein kuch nahi batata; rule 0 se divide karne ke bajay samaanta 0 kar deta hai.

## Hal tak pahuncho

### Example 1: teen dost

A ne 2, 4 diye (average 3). B ne 1, 3, 5 (average 3), C ne 5, 4, 3 (average 4). A ke liye film 3: common films par deviations A −1, +1; B −2, 0; C +1, 0. B ke saath samaanta 2 / (1.4142 × 2) = 0.7071 hai aur C ke saath −0.7071. Sirf B madad karta hai: 3 + 2 = 5.

**Kyun ye example?** C ne film 3 ko 3 stars diye, aur seedhe stars milane par andaza bina wajah neeche aa jaata.

### Brute force

Har sawaal par critic ko baaki sab se film dar film compare karo: 4,000 sawaal × 400 critics × 250 films yaani 400 million steps.

### Optimal

Deviation table `D` banao jisme khaali cells mein 0 ho, aur 0/1 wala table `B`. `D` aur uske transpose ka product saare upar wale hisse deta hai, `D` ke squares aur `B` ke transpose ka product neeche wale. Phir har sawaal samaanta table ki ek row chhaanta hai, stable sort karta hai, `k` rakhta hai aur unke deviations milata hai.

## Code likho

Input padho, `guess_stars` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 · m + q · n log n) hai aur extra space O(n^2 + n · m) hai.

Aam galti: Pehle `k` sabse kareeb critics chun lena aur baad mein poochhna ki film kisne dekhi. Aksar unmein se kisi ne nahi dekhi hoti.

**Marks nahi, mood compare karo: har critic ko uske apne beech se naapo.**
