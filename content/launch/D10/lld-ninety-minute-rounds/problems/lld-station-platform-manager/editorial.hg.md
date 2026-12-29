## Samasya

**Deri aur cancel ke beech trains ko platform do, aur tabhi bolo jab station theek haalat mein ho.**

```text
Input                   Output
10                      yes
station 5               yes
platform p1 12          hall: mail platform p1
platform p2 20          p1
speaker hall            hall: local platform p2
plan mail 10 100 110    p2
plan local 8 112 120    hall: goods waits
plan goods 18 100 118   wait
cancel local            hall: local cancelled
board p2                hall: goods platform p2
where goods             yes
                        goods:100-118
                        p2
```

`mail` `p1` leti hai, `local` uske bahut paas hai aur `p2` leti hai, aur `goods` rukti hai. Cancel se `p2` khulta hai, aur `goods` ko wo usi call mein milta hai.

## Samasya samjho

- Conflict do stay par ek hi test hai, jisme gap dono taraf hai.
- Naya platform, deri aur cancel, teeno kisi waiting train ki madad kar sakte hain.
- Listeners palat kar pooch sakte hain, isliye unhe poori tay haalat milni chahiye.

> **Note:** Round mein poochho ki late train apna platform rakh sakti hai ya nahi. Yaatriyon ko fark padta hai, aur isse dhoondhne ka kram badalta hai.

## Hal tak pahuncho

### Example 1: do trains aur ek platform

Gap 3 hai. `x` 10 se 20 tak rukti hai aur `y` 22 se 30 maangti hai, isliye `y` wait karti hai. Ab `x` 15 late hai aur 25 se 35 tak rukti hai. Uska kisi se conflict nahi aur wo apni jagah rakhti hai; `y` ab bhi rukti hai, kyunki 22 se 30 us se takraata hai.

**Kyun ye example?** Deri ek train ko hilaati hai par doosri ki madad ho bhi sakti hai aur nahi bhi, isliye line ko try karo, andaaza mat lagao.

### Brute force

`plan`, `delay` aur `cancel` har ek ke andar dhoondho, rakho aur bolo. Wahi niyam teen jagah hote hain, aur jaldi hi ek copy gap ya line bhool jaati hai.

### Optimal

`Train` apne time aur platform rakhti hai, isliye board trains se hi nikalta hai. `seat` ek train ko rakhta hai, `settle` line par chalta hai, `speak` texts ki list khaali karta hai. Har public method inhi teen ki chhoti si kataar hai.

```text
                                 «interface»
  Station ---------- 0..* -------> Listener
   | addPlatform, addListener     hear(train, text)
   | plan, delay, cancel            ^        ^
   | platformOf, board              |        |
   | conflicts                   Speaker   Screen ---> Station
   |                             (the program's)     platformOf
   |---- 0..* ---> Platform   name, coaches
   |---- 0..* ---> Train      times, coaches, platform
   |---- waiting line, in order ---> Train
```

## Code likho

Ek `Station` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(w · p · t) for a call hai aur extra space O(p + t) hai.

Aam galti: Deri ke beech mein `hear` call karna. Speaker sahi lagta hai, par `platformOf` poochne wali screen wo platform dikhati hai jo train abhi khone wali hai.

**Pehle saare badlaav karo, phir duniya ko ek baar batao.**
