## Samasya

**Daayen aur neeche chalkar aakhri cell tak pahuncho, chai jitni ho sake utni garam, dhakkan zyada se zyada ek baar.**

```text
Input      Output
2 3 5 10   5
-2 -6 3
4 -5 -2
```

Pehle neeche wala walk 4 aur phir -5 se guzarta hai. -5 wale cell par dhakkan lagane se garmi 3, 7, 7, 5 chalti hai.

## Samasya samjho

- Cap `h` har cell ke baad lagta hai, sirf aakhir me nahi.
- Garmi `0` ya kam hote hi walk khatam, baad ka stall use nahi bacha sakta.
- Dhakkan zaroori nahi hai aur sirf ek cell par kaam karta hai.

> **Note:** Cap ki wajah se kisi walk ke cells ka sum garmi nahi batata.

## Hal tak pahuncho

### Example 1: ek chhota do by do ground

Start garmi 6, cap 7, rows 5 phir 1, aur -8 phir 2. Daayen jaane par 7, phir 7, aur aakhri cell ke baad kat kar 7. Neeche jaane par 7, phir -8 wala cell, jise sirf dhakkan bachata hai, phir 7. Dono 7 par pahunchte hain, par dhakkan sirf pehle ke paas bacha hai.

**Kyun ye example?** Isse dikhta hai ki cap garmi barbaad karta hai, aur dhakkan bachana kaam ka hai.

### Brute force

Har walk aur dhakkan ki har jagah try karo. 300 by 300 ground me walks bahut zyada hain.

### Optimal

Ek hi cell par, dhakkan ki ek hi haalat wale do walks milao. Zyada garam wala aage ke kisi bhi cells ke baad kam se kam utna hi garam rehta hai, kyunki same number jodna aur `h` par kaatna order nahi badalta. To sirf maximum matter karta hai. Har cell par upar aur baayen ki behtar value lo. Cell lagakar dhakkan bacha aur dhakkan laga wali values banao. Dhakkan laga wali value is cell ko dhakkan se chhodne par bhi aa sakti hai. Zero ka matlab kharab hai, use aage nahi badhate.

## Code likho

Input padho, `bestHeat` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chai-flask-walk-across-fest-gr-run]]

Time complexity O(r · c) hai aur extra space O(c) hai.

Aam galti: sabse bade sum wala walk lekar us par dhakkan aur cap lagana.

**Jab zyada kabhi bura nahi, to har state ke liye bas maximum rakho.**
