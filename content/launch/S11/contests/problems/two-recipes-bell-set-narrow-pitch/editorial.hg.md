## Samasya

**Har ghanti ke liye ek recipe chuno, saare niyam rakho, aur sabse uncha aur sabse neecha pitch jitna ho sake paas lao.**

```text
Input     Output
2 1       1
1 8
2 9
1 1 2 1
```

Sample 1 me dono neeche pitch wali jodi band hai, aur 8 ke saath 9 wali choice ka spread 1 hai.

## Samasya samjho

- Ek niyam choices ki ek jodi band karta hai.
- Spread sirf chuni hui recipes ka hota hai.
- Niyam hi poore na ho sakein to jawab -1 hai.

> **Note:** Band jodi do arrows banati hai, har taraf ek.

## Hal tak pahuncho

### Example 1: do ghantiyan, ek niyam

Pitches (1, 10) aur (3, 12) lo, aur niyam ye ki dono ke liye ek saath recipe 1 nahi. Window 1 se 3 fail hoti hai. Window 1 se 12 chalti hai, aur window 10 se 12 spread 2 ke saath chalti hai, to jawab 2.

**Kyun ye example?** Isse dikhta hai ki sabse patli window neeche pitches se door ho sakti hai.

### Brute force

Recipes ke saare chunav aazmao. 400 ghantiyon ke saath ye 2 ki power 400 hai, namumkin.

### Optimal

Window fix karo. Uske bahar ki har recipe doosri recipe ke arrow se band hoti hai, aur har niyam do arrows deta hai. Window tab chalti hai jab kisi ghanti ki dono recipes ek strongly connected hisse me na hon. Badi window kabhi buri nahi, to upar wala pointer chalne tak badhao, phir neeche wala.

## Code likho

Input padho, `narrowestSet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-recipes-bell-set-narrow-pi-run]]

Time complexity O(n · (n + m)) hai aur extra space O(n + m) hai.

Aam galti: Sirf sabse neeche wali window dekhna, ya window ke bahar wali recipe ko graph me band karna bhool jana.

**Jab window badhne se feasibility badhti hai, to two pointers sabse patli window dhundh lete hain.**
