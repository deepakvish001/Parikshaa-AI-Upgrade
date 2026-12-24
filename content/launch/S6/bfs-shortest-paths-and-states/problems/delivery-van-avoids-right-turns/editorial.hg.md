## Samasya

**Depot se customer tak jaane ke sabse kam right turns batao.**

```text
Input   Output
2 4     1
S...
###T
```

Upar wali row east ki taraf chali jaati hai. Customer aakhri square ke neeche hai, aur east muh karke south jaana right turn hai. To jawab 1 hai.

## Samasya samjho

- Sirf right turns ki cost hai. Left turn aur seedha chalna muft hai.
- Pehla move kisi bhi direction me ho sakta hai, bina cost ke.
- Ek move me U-turn allowed nahi, isliye dead end me van phans jaati hai.

> **Note:** Block ke chakkar me teen left turns van ko usi taraf ghumate hain jis taraf ek right turn, aur wo muft hain. Isliye sabse chhota raasta aksar best nahi hota.

## Hal tak pahuncho

### Example 1: ek signal wala chhota block

2 by 2 khule shehar me depot upar baayen aur customer neeche daayen hai. Pehle south chalo, phir left mudkar east. Koi right turn nahi chahiye, to jawab 0 hai.

**Kyun ye example?** Pehle east chalne par right turn lagta, to pehla move matter karta hai.

### Brute force

Har square aur direction ki cost rakho, aur sab par tab tak chalo jab tak kuch na badle. 20000 squares ke ghumaavdaar raaste me hazaaron passes, yaani billions of steps lagte hain.

### Optimal

State ek square aur van ke muh ki direction hai. Usse teen moves hain: seedha aur left ki cost 0, right ki 1. Deque lo: muft moves aage aur paid moves peeche daalo. Depot ki chaaron directions 0 se shuru karo. Customer par chaaron values me sabse chhoti lo.

## Code likho

Input padho, `fewestRightTurns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:delivery-van-avoids-right-turn-run]]

Time complexity O(r · c) hai aur extra space O(r · c) hai.

Aam galti: har square ki ek hi cost rakhna. Wahi square doosri direction se pahunchne par alag moves deta hai.

**Agar agla move is par depend kare ki tum kaise aaye, to aana bhi state ka hissa hai.**
