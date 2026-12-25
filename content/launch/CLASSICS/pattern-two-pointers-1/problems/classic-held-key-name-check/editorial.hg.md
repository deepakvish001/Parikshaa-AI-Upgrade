## Samasya

**Batao ki screen ka text word ho sakta hai jisme kuch letters repeat hue hain.**

```text
Input      Output
priya      YES
ppriiyaa
```

Screen ppriiyaa par p do baar, phir r, phir i do baar, phir y, phir a do baar hai. Isme p, r, i, y, a isi order me hain, jo word priya hai.

## Samasya samjho

- `word` wo hai jo student likhna chahta tha, aur `typed` jo screen par aaya.
- Letter word se zyada baar aa sakta hai, kam baar nahi.
- Koi naya letter nahi aa sakta, aur order nahi badalta.

> **Note:** Repeat sirf screen ke theek pichhle letter ki copy hai, bahut pehle dekhe letter ki nahi.

## Hal tak pahuncho

### Example 1: double letter jo kam pad gaya

Word `look` aur screen `llok` lo. l match hua, doosra l uska repeat hai, aur o match hua. Ab k aata hai, par word abhi doosre o ka intezaar kar raha hai. k, o ka repeat nahi hai, to jawab `NO` hai.

**Kyun ye example?** Dono strings me l, o, k isi order me dikhte hain, phir bhi ek o kam hai. Letter-letter ginne se hi ye pakda jaata hai.

### Brute force

Har screen letter par word ki un saari jagahon ka set rakho jahan tak pahunch sakte hain. Ye 100000 guna 100000 tak ja sakta hai, bahut slow.

### Optimal

`i` ko word par rakho. Screen ko letter-letter padho. Agar wo `word[i]` ke barabar hai, to use lo aur `i` badhao. Warna wo screen ke theek pichhle letter ke barabar hona chahiye, nahi to jawab `NO`. Aakhir me `i` word ke end par hona chahiye. Match hote hi letter lena safe hai, kyunki baad ki copy repeat gini ja sakti hai.

## Code likho

Input padho, `couldBeTyped` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-held-key-name-check-run]]

Time complexity O(|word| + |typed|) hai aur extra space O(1) hai.

Aam galti: aakhri check bhool jaana. Tab beech me hi ruk gayi screen bhi maan li jaati hai.

**Pehle word se match karo, phir repeat maaf karo, aur khatam tabhi maano jab word poora ho jaye.**
