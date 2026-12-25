## Samasya

**Sabse lamba raasta nikaalo jo baari baari chadhta aur utarta hai, aur utni lambai wale raaste gino.**

```text
Input               Output
6                   3 2
50 10 20 80 40 30
1 1 1 2 2
```

Gaon 1 (50) ke do neeche padosi 2 aur 3 hain aur ek upar padosi 4. Gaon 2 se 1 par chadh kar 3 par utar sakte hain. Gaon 5 aur 6 gaon 2 se upar hain, to dono se safar 2 tak utraai se shuru ho sakta hai: 3 sadkon wale do raaste. 1 se 4 jaana do baar chadhna hota.

## Samasya samjho

- `par` pehle gaon ke baad har gaon ko ek sadak deta hai, to sadkein ek tree banati hain.
- Raasta aur uska ulta ek hi raasta hai.
- Koi sadak use na ho sake to jawab `0 n` hai.

> **Note:** Har raaste me ek gaon hota hai jo gaon 1 ke sabse paas hai. Raasta wahin gino to ek hi baar ginega.

## Hal tak pahuncho

### Example 1: ek star jisme do neeche aur ek upar padosi

Beech me 5 unchai ka gaon lo, padosiyon ki unchai 1, 2 aur 9. Do neeche padosi 2 sadkon ka raasta banate hain: chadho, phir utro. Upar wala kisi neeche wale se nahi jud sakta, kyunki dono sadkein chadhai hongi. To 2 sadkon ka theek ek raasta hai.

**Kyun ye example?** Isse dikhta hai ki kaunse haath mil sakte hain ye unki direction par nirbhar hai.

### Brute force

Har gaon se chalo aur tabhi aage badho jab direction badalti rahe. Ye `n` baar `n` tak steps hain, 80000 gaon ke star par billions steps.

### Optimal

Gaon `n` se 2 tak chalo, to har child parent se pehle taiyaar hota hai. Har gaon par neeche jaane wale do haath rakho: utraai se shuru hone wala sabse accha aur chadhai se shuru hone wala sabse accha, ginti ke saath. Child `c` wali sadak parent ko ek haath deti hai jiska pehla kadam upar ya neeche hai, aur uske baad `c` ki ulti state aati hai. Pehle is haath ko usi direction ke pehle se maujood haath se jodo aur gintiyon ka product jodo. Phir ise rakho.

## Code likho

Input padho, `seesawDrive` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-up-down-hill-drive-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: saadhe diameter ki tarah upar par chadhai wale haath ko utraai wale haath se jod dena.

**Pattern wale path DP me state pehle kadam ki direction hoti hai, aur do haath jodne ka apna niyam hota hai.**
