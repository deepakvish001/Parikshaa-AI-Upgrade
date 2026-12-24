## Samasya

**Station a se station b tak ke track ke tukde gino.**

```text
Input                           Output
10                              3
10 20 30 41 25 -1 -1 -1 -1 55
41 55
```

Sample 1 me station 41, 20 ke neeche hai, aur station 55, 25 ke neeche, jo khud 20 ke neeche hai. Raasta 41, 20, 25, 55 hai, to 3 tukde.

## Samasya samjho

- Tukde gino, stations nahi.
- Ek hi raasta `a` se mudne wale station tak upar aur phir `b` tak neeche jaata hai.
- Mudne wala station dono ke upar wala sabse neeche ka station hai.

> **Note:** Upar wala junction tabhi aata hai jab `a` aur `b` alag halves me hon.

## Hal tak pahuncho

### Example 1: top se hokar raasta

`1 2 3 4 5 6 7` lo, a = 4 aur b = 6. 4 ke upar note karo: 4 ko 0 tukde, 2 ko 1, 1 ko 2. 6 se chadho: 3 par (1 tukda), phir 1 par (2 tukde). Station 1 list me hai, to total 2 + 2 = 4.

**Kyun ye example?** Yahan mod junction par hai, is chhote tree ka sabse lamba safar.

### Brute force

`a` se ek-ek tukda bahar failo jab tak `b` na dikhe. Isme dono dishaon ke links chahiye aur poora network dekhna padta hai.

### Optimal

Har station ka parent rakho. `a` se chadho aur likho ki upar wale har station ko kitne tukde lagte hain. Phir `b` se chadho aur tukde gino jab tak likha hua station na mile. Jawab tumhari ginti aur likha hua number jodkar hai. Dono chadhai height se lambi nahi, aur tree padhna O(n) hai.

## Code likho

Input padho, `piecesBetween` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:track-pieces-between-two-stati-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: junction tak ke dono poore raaste jod dena. Mudne wale station se upar ke tukdon par gaadi jaati hi nahi.

**Doori = a se upar ka raasta aur b se upar ka raasta, milne ki jagah tak.**
