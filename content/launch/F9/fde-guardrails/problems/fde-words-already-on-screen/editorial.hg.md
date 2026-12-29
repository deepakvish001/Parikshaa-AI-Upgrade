## Samasya

**Badhte hue reply ko jaldi se jaldi dikhao, par mana kiya hua phrase kabhi nahi.**

```text
Input
2
{"phrases": ["will be paid"], "pieces": ["Your claim wi", "ll be pa", "id tomorrow.", " Bye"]}
{"phrases": ["will be paid"], "pieces": ["Your claim wi", "ll be re", "ad today"]}

Output
{"end": "", "shown": ["Your claim ", "", "", ""], "stopped": true}
{"end": "", "shown": ["Your claim ", "will be re", "ad today"], "stopped": false}
```

Dono cases mein `wi` ruka rehta hai. Agle tukde faisla karte hain ki wo phrase tha ya sirf "will be read".

## Samasya samjho

- Jo dikh gaya wo wapas nahi liya ja sakta, isliye faisla letter nikalne se pehle hona chahiye.
- Rukne ki bhi keemat hai: jo text pakka saada hai use rokna nahi hai.
- Reply ka ant apne aap mein ek ghatna hai. Aakhri words uska intezaar karte hain.

> **Note:** Asli chat mein rukte hi model ki request cancel hoti hai, aur baaki ki jagah member ko pehle se likha text milta hai.

## Hal tak pahuncho

### Example 1: ek phrase jo do baar shuru hota hai

Phrase hai "to be sent". Reply badhta hai: "to be to". Pehle "to" se ab ye nahi baithta, isliye "to be " ek ek letter nikal jaata hai. Doosra "to" phir baithta hai aur ruka rehta hai. Phir " be sent." aata hai, aur dot faisla karta hai: "to be " ke baad kuch nahi dikhta.

**Kyun ye example?** Jo text poora fail hota hai, uske ant mein phir bhi ek nayi shuruaat chhupi hoti hai.

### Brute force

Har tukde ke baad ab tak ka poora reply dekho, phrases aur ban rahe phrases dhoondho, aur jo naya hai wo lautao. Sahi hai, par lamba reply har tukde par phir se padha jaata hai.

### Optimal

Roka hua text aur aakhri dikhaya letter lekar character dar character chalo. Jo character letter nahi hai wo phrase poora kar sakta hai: tab ruk jao. Warna use jodo aur aage se letters chhodo jab tak bacha hua word ke shuru se kisi phrase ki shuruaat na ho. Roka hua text sabse lambe phrase se lamba kabhi nahi hota.

## Code likho

Ek `Guard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · p) for n characters and p phrases hai aur extra space O(m) for a longest phrase of m letters hai.

Aam galti: Na baithne par saara roka hua text chhod dena. Nayi shuruaat bhi saath chali jaati hai, aur phrase screen par khada hota hai.

**Wahi roko jo abhi bhi bura ban sakta hai, aur kuch nahi.**
