## Samasya

**Prototype ke badle hue clones ke roop mein enemies nikaalo aur unhe origin ke hisaab se gino.**

```text
Input               Output
5                   yes
wave wolf 10 3      wolf 10 5
spawn wolf fast 2   wolf 10 5
show 1              1
made wolf           1
alive wolf
```

Wolf ki speed prototype mein 3 aur clone mein 5 hai. Enemy sirf clone hai, isliye dono ginti 1 hain.

## Samasya samjho

- Spawner kram jaanta hai, pehle clone aur phir badlaav; badlaav kya karta hai, ye uska kaam nahi.
- `origin` batata hai enemy kahan se aaya, `title` sirf wo hai jo player padhta hai.
- Split is waqt ke enemy ki copy hai, wave ke prototype ki nahi.

> **Note:** Ye prototype pattern hai, clone ke baad ek step ke saath, jo `apply` wale object ke roop mein milta hai.

## Hal tak pahuncho

### Example 1: gufa mein do bat

Wave `bat` ki health 6 hai. Pehle clone ka naam `king` hota hai, doosre ko 1 ki chot lagti hai. `king` ko 2 damage lagta hai aur wo split hota hai: naya bhi `king` hai, 4 health ke saath. `bat` se bane: 3. Pehla `king` gir jaaye to 2 zinda hain.

**Kyun ye example?** Isme naya naam, chot aur split hai, yaani wo teen cheezein jo ginti bigaad sakti hain.

### Brute force

Har roop ke liye ek class, ya values ki lambi list wali constructor call, aur haath se badhte counters. Har naya roop code badhata hai, aur ek jagah bhoola hua counter hamesha galat rehta hai.

### Optimal

`Enemy` apne saare fields ke saath khud clone hota hai, origin ke saath bhi. `Spawner` ke paas apne prototypes ka map aur return kiye hue enemies ki list hai. Spawn hamesha wahi teen steps hai, isliye naye tarah ke badlaav ke liye nayi line nahi chahiye. Ginti asli objects se poochti hai, aur kuch saath saath badalna nahi padta.

```text
   Spawner -----------------> Enemy
   addWave(prototype)   0..*  origin (fixed), title, health, speed
   spawn(origin, change)      rename, setSpeed, hurt
   split(enemy)               clone()
   made, alive
      |                       «interface» Change
      '---------------------> apply(enemy)
                                ^      ^      ^
                             Faster  Weaker  Named (the program's)
```

## Code likho

Ek `Spawner` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for spawn and split, O(e) for a count hai aur extra space O(e + w) for e enemies and w waves hai.

Aam galti: Prototype ko badalkar phir uska clone lena. Pehla enemy sahi hai, doosre mein do badlaav hain, aur har spawn par wave aur ajeeb hoti jaati hai.

**Prototype ko kabhi mat chhuo: clone ko badlo, aur clone ko yaad rehne do ki wo kahan se aaya.**
