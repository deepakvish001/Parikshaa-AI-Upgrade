## Samasya

**Clip ko aise kaato ki dono hisse milkar bilkul poori clip jaise rahein.**

```text
Input                 Output
11                    yes
clip intro 5          yes
clip talk 10          yes
steady music 2 8 30   no
put talk music        yes
put intro music       intro:0-5 talk:5-9 rest:9-15
split talk 4 rest     2-4
clips                 0-4
effects talk          30
effects rest          0
level 10
level 13
```

Music `talk` ke second 2 se 8 tak hai. 4 par cut aage 2-4 chhodta hai aur `rest` mein 0-4, aur timeline par levels wahi rehte hain.

## Samasya samjho

- Effect apni clip ke seconds mein ginta hai. Aage ki clip hat jaaye to kisi effect ko badalna nahi padta.
- Cut ke baad ek ki jagah do effects hain, isliye ek hisse ka boost doosre tak na pahunche.
- Ek hi effect object kai clips par lag sakta hai. Har clip ko apna chahiye.

> **Note:** Timeline, clip aur effect teen star hain: har ek sirf apne neeche wale star ka maalik hai.

## Hal tak pahuncho

### Example 1: beech se kata fade

6 seconds ki clip par 0-6 ka fade hai jo 4 se shuru hota hai aur 2 se badhta hai. 2 par cut: pehla piece 0-2 hai, 4 se. Doosra 0-4 hai aur 4 + 2 × 2 = 8 se shuru hota hai.

**Kyun ye example?** Cut ke pehle aur baad har second par jod wahi hai.

### Brute force

Saare effects ek list mein timeline ke seconds mein rakho aur har kind ko apne `if` se kaato. Tab har remove number khiskaata hai, aur anjaan kind kat hi nahi sakti.

### Optimal

`Clip` ke paas `cut` hai jo har effect se do pieces maangta hai aur khaali wale chhod deta hai. `Fade.piece` apne pehle second ke `levelAt` se shuru hota hai, aur `Steady` step 0 wala fade hai. `addEffect` `piece(0, length)` rakhta hai, jo class jaane bina bani copy hai. Clip ka start poochne par joda jaata hai.

```text
   Timeline <*>---------> Clip <*>--------> «interface» Effect
   addClip, addEffect 0..*  name     0..*   begin, end, levelAt
   split, boost, remove     length          raise
   levelAt, clips           cut(at)         piece(from, to)
   effects                                    ^     ^     ^
                                              |     |     |
                                          Steady  Fade  Blink
                                                (the program's)
   split "a" at 4:
   a |--------------|   becomes   a |---|  b |----------|
        [==fade==]                   [==]    [=fade=]
```

## Code likho

Ek `Timeline` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c + e) for a command hai aur extra space O(c + e) hai.

Aam galti: Wahi effect rakh lena jo call karne wale ne diya. Sab sahi dikhta hai jab tak wahi object do clips par na ho aur ek ko boost na mile.

**Har part ko khud ko kaatne aur copy karne do, aur poore ko pieces sahi jagah rakhne do.**
