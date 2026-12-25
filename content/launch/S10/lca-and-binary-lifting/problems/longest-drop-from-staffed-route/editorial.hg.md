## Samasya

**`a` se `b` tak ke har route ke liye kisi bhi pole ki route se sabse badi doori batao.**

```text
Input          Output
7 2            20
1 1 2 2 3 4    24
4 3 2 20 5 1
7 6
6 1
```

Pehle plan me sirf pole 5 route ke bahar hai, aur wo pole 2 se 20 m par hai. Doosre plan me poles 4, 5 aur 7 pole 2 ke raaste pole 1 se latke hain, aur sabse door pole 5 hai, 24 m.

## Samasya samjho

- Network ek tree hai jiska root pole `1` hai.
- Route wale pole ki doori 0 hai.
- Lengths badi hain, isliye distances ko 64 bits chahiye.

> **Note:** Route ko kaat kar nikaal do. Jo bachta hai wo kisi ek route pole se latka hai, to har tukda usi pole se naapa ja sakta hai.

## Hal tak pahuncho

### Example 1: teen branches wala pole

Pole 1 ke teen children hain, lines 5, 3 aur 2 metre ki. Route ek child se pole 1 hokar doosre child tak jaata hai, 5 m aur 3 m wali lines se. Pole 1 par sirf teesri branch bachti hai, to jawab 2 hai.

**Kyun ye example?** Do sabse lambi branches wahi hain jo route use karta hai. Sirf do rakhoge to jawab kho jaayega.

### Brute force

Har plan ke liye saare route poles se bahar phailo aur sabse badi doori lo. Har plan par karib n kaam, kul 900 million steps.

### Optimal

Aakhri pole se upar chalte hue har pole ke neeche ki teen sabse lambi branches rakho. Pehle pole se neeche chalte hue parent ke raaste jaane wali sabse lambi walk nikaalo. Pole `v` ke liye parent ki wo best branch jo `v` se nahi jaati, uski side value hai, aur side values ka maximum lift karo. Plan meeting pole par do hisson me bantta hai. Har end apni sabse lambi branch aur meeting pole ke theek neeche tak ki side values jodta hai. Meeting pole upar ki walk aur wo sabse lambi branch deta hai jo route use nahi karta.

## Code likho

Input padho, `longestReach` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-drop-from-staffed-rout-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: route pole ki sabse lambi branch le lena jabki route usi branch me ja raha hai.

**Path ke aaspaas sirf wahi ginta hai jo usse latakta hai, aur meeting pole ki do branches chali jaati hain.**
