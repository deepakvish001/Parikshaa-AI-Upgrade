## Samasya

**Wo forks gino jinse koi shaakh nahi nikalti.**

```text
Input           Output
7               4
4 8 2 6 1 3 5
```

4, 8 aur 2 sabse shaakhayein hain. Chaar forks 6, 1, 3 aur 5 se koi nahi, to 4 tips hain.

## Samasya samjho

- `-1` ko chhod kar har number ek fork hai.
- Tip ko tree me **leaf** kehte hain.
- Tag numbers ka jawab me koi role nahi.

> **Note:** Ek shaakh wala fork tip nahi hai, chahe uski ek side khaali ho.

## Hal tak pahuncho

### Example 1: ek tedha ped

`9 9 9 9` lo. Pehle 9 se do shaakhayein hain. Uske left fork se chauthe 9 tak ek shaakh hai. Right fork se koi nahi. To tips hain chautha fork aur right fork: jawab 2.

**Kyun ye example?** Isme ek fork sirf ek shaakh wala hai, aur laaparwah check wahin galti karta hai.

### Brute force

Har fork ko list me rakho aur har ek ki dono sides check karo. Ye O(n) hai aur theek hai, bas tree arrays me chahiye.

### Optimal

Har fork se ek sawaal poochho: kya dono sides khaali hain? Haan to wo 1 jodta hai. Nahi to uska jawab uski shaakhaon ke jawabon ka jod hai. Jo shaakh nahi hai wo 0 jodti hai. Walk har fork ko ek baar chhuti hai, to time forks ki ginti ke saath badhta hai.

## Code likho

Input padho, `countTips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:forest-branch-tip-nests-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `and` ki jagah `or` likhna. Tab ek shaakh wala fork bhi tip gin liya jaata hai.

**Leaf wo node hai jiska koi child nahi.**
