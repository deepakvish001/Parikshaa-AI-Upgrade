## Samasya

**Kaam ke ghante chuno taaki paisa sabse zyada ho, jab har stretch ki mehnat E tak ho aur ek stretch B tak ja sake.**

```text
Input       Output
5 4 7       23
2 2 3 2 2
5 3 6 4 8
```

Paancho ghante kaam karne me effort 11 lagta hai, to kisi ghante me aaram zaroori hai. Ghanta 2 me aaram se effort 2 aur 7 ke stretch bante hain. Drink 7 wale ko sambhal leti hai, aur sirf 3 rupaye chhootte hain.

## Samasya samjho

- `w[i]` ghanta `i` ki mehnat hai aur `v[i]` uska paisa.
- Stretch par total mehnat ki had hai, ghanton ki ginti ki nahi.
- Drink ek stretch ki had `B` kar deti hai; wo koi baantne wali extra mehnat nahi deti.

> **Note:** Kamai = total paisa minus aaram wale ghanton ka paisa. To chhoota paisa sabse kam karo.

## Hal tak pahuncho

### Example 1: drink shuru me behtar hai

E = 2, B = 4 lo, effort 1 wale saat ghante, paisa 9, 9, 9, 9, 1, 1, 1. Drink ghante 1 se 4 par lagao aur ghanta 5 me aaram karo. Ghante 6 aur 7 ek normal stretch hain. Sirf 1 rupaya chhootta hai, to kamai 38. Aakhri stretch ke liye bachayi drink ye nahi kar sakti.

**Kyun ye example?** Isse dikhta hai ki drink use ho chuki wali table ko baad ke aaram ke paar bhi chalna hai.

### Brute force

Kaam ke ghanton ka har set aazmao. 100000 ghanton me ye namumkin hai. Har pichhle aaram ko dekhne wala DP sahi hai par badi had par karib 5 billion steps leta hai.

### Optimal

Ghanta 1 se pehle aur ghanta n ke baad ek aaram jodo, dono ka paisa 0. `f0[i]` wo sabse kam chhoota paisa hai jab `i` par aaram ho aur drink na lagi ho, aur `f1[i]` jab zyada se zyada ek drink lagi ho. Pichhla aaram `j` normal hai agar `P[i-1] - P[j]` zyada se zyada `E` ho. To `f0[i] = v[i] + x`, jahan `x` us window ka sabse chhota `f0[j]` hai. Aur `f1[i] = v[i] + min(y, z)`, jahan `y` usi window ka sabse chhota `f1[j]` aur `z` `B` wali window ka sabse chhota `f0[j]` hai. Dono window ke start sirf aage badhte hain, to teen monotone queues har minimum average constant time me deti hain. Jawab total paisa minus `f1[n+1]` hai.

## Code likho

Input padho, `bestEarnings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rider-shift-with-one-energy-dr-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf E ke liye jawab nikaal kar ek best aaram wala ghanta wapas jod dena. Drink se saare aaram ki jagah badal sakti hai.

**Kya chhodna hai wo chuno, aur har had ko apni window do.**
