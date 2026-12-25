## Samasya

**Kaunse do decorators kisi bhi stacking order mein sahi score aur log dete hain?**

```text
Input   Output
2       in P, in F, bat 12, out F 7, out P 14
PF 12   in F, in P, bat 12, out P 24, out F 19
FP 12   total 33
```

`PF` mein powerplay upar hai, isliye usme pehle ghusa jaata hai. Penalty `12` ko `7` karti hai, phir powerplay double karke `14`. `FP` mein pehle double hota hai, `24`, aur penalty `19` chhodti hai. Total `33`.

## Samasya samjho

- Word decorators ko upar se neeche ginata hai.
- Har decorator lautayi value badalta hai, andar jaane wale runs nahi.

> **Note:** ek hi decorator ek word mein kai baar aa sakta hai.

## Hal tak pahuncho

### Example 1: ek chhota over

Word `FP` aur `3` runs lo. Penalty wrapper `in F` log karke apne neeche wale powerplay wrapper ko call karta hai. Wo `in P` log karke `bat` ko call karta hai, jo `3` lautata hai. Powerplay use `6` banata hai aur `out P 6` log karta hai. Penalty wrapper mein wapas, `6 - 5 = 1`, to `out F 1`.

**Kyun ye example?** ulta order pehle zero deta aur phir zero ko double karta.

### Brute force

Word padho aur score haath se nikalo, aakhri letter se pehle letter ki taraf. Do rules ke liye chal jaata hai, par phir rules alag decorators hone ki jagah program mein uljhe rehte hain.

### Optimal

Decorators ka stack nested calls hai: `@penalty` ke upar `@powerplay` ka matlab `powerplay(penalty(bat))`. Isliye har decorator ko bas apna step pata hona chahiye: log, `fn` ek baar call, result badlo, log, return. Andar jaane aur bahar aane ka order apne aap ban jaata hai. Ek over par har letter ki ek call lagti hai.

## Code likho

Input padho, `powerplay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * L) hai aur extra space O(L) hai.

Aam galti: call se pehle `runs` badalna, jisse order ulta ho jaata hai, ya penalty ko zero se neeche jaane dena.

**Upar wala pehle andar, aur sabse aakhir mein bahar.**
