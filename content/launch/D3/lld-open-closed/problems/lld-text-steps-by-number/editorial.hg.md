## Samasya

**Text ko kisi bhi steps se guzaaro, unke number ke order mein.**

```text
Input                             Output
6                                 the *** of room
hide 10 pin                       my *** or your pins
keep 20 4                         1
run 6 the pin of room 7 changed   *** and pins and ***
upto 10 5 my pin or your pins
remove 20
run 5 pin and pins and pin
```

`pin` `***` ban jaata hai, phir chaar words bachte hain. `runUpTo(10, …)` mein kuch nahi kat-ta. `removeSteps(20)` ek step hatata hai.

## Samasya samjho

- Step khud batata hai ki uski jagah kahan hai. Jodne wale ko baaki steps jaanne ki zaroorat nahi.
- Number ek jagah hai, key nahi: kai steps ka number same ho sakta hai.
- Ek step ka result agle ka input hai, isliye order se jawab badalta hai.

> **Note:** Naya kaam baahar se judta hai, aur `Pipeline` band rehti hai. Yahi open/closed principle hai.

## Hal tak pahuncho

### Example 1: ginti wala ek notice

Number 2 ka `count` jodo aur phir number 1 ka `keep` 1. Text `rice and dal` pehle `rice` tak kat-ta hai, phir ginti hoti hai: `rice 1`. Judne ke order mein pehle ginti hoti aur kat kar sirf `rice` bachta.

**Kyun ye example?** Kaun sa step pehle chalega, ye number tay karte hain, judne ka order nahi.

### Brute force

Har step `run` ke andar likho, aur kuch ko band karne ke switch rakho. Tab har naya step is method ko badalta hai, beech mein uski sahi jagah aasani se galat ho jaati hai, aur doosron ke likhe steps jud nahi sakte.

### Optimal

Ek list rakho, hamesha `order()` se sorted, aur same number judne ke order mein. Stable sort yahi karta hai. `run` aur `runUpTo` ek hi loop istemal karte hain jo text aage deta hai, aur `removeSteps` list ko filter karta hai. Koi method nahi poochta ki step kya karta hai.

```text
          «interface»
             Step <-------------------- Pipeline
         order, apply    0..*, sorted   addStep, removeSteps
          ^        ^                    run, runUpTo
          |        |
   HideWord,      FlipWords,
   KeepFirst      CountWords (the program's)
```

## Code likho

Ek `Pipeline` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) steps for a run, O(s log s) for adding hai aur extra space O(s) hai.

Aam galti: Number se step tak ka map. Ye seedha lagta hai, par same number wala doosra step pehle ko chupchaap baahar kar deta hai.

**Har step apni jagah khud rakhe, pipeline sirf sort kare aur aage de.**
