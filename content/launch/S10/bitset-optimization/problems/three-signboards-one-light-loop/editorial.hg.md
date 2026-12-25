## Samasya

**Sabse saste teen signboard dhoondo jo aapas me taar se jud sakein.**

```text
Input         Output
5 6           9
10 10 1 4 4
1 2
2 3
1 3
3 4
4 5
3 5
```

Taar do triangle banate hain, 1-2-3 aur 3-4-5. Unka kharcha 21 aur 9 hai, to jawab 9 hai.

## Samasya samjho

- Teen ke loop ko teeno taar chahiye.
- Paisa sirf boards ka lagta hai.
- 10^9 ke teen kharche 32-bit int me nahi aate.

> **Note:** Har loop me koi taar hota hai, isliye har taar ko uske best teesre board ke saath azmane se kuch nahi chhootta.

## Hal tak pahuncho

### Example 1: ek shared taar par do loop

Kharche 5, 5, 50, 2 lo aur taar 1-2, 1-3, 2-3, 1-4, 2-4. Taar 1-2 ke common board 3 aur 4 hain. Board 4 sasta hai, to loop 12 ka hai.

**Kyun ye example?** Chhote number wala teesra board sasta nahi hai, isiliye numbering maayne rakhti hai.

### Brute force

Boards ke saare triples azmao. 3000 boards par ye karib 4.5 billion triples hain.

### Optimal

Boards ko kharche se sort karo aur usi kram me naye number do. Har board ke padosi bitset me rakho. Har taar ke liye do bitsets ka AND lo; pehla set bit dono siron se juda sabse sasta board hai. Har taar par karib 47 word operations lagte hain.

## Code likho

Input padho, `cheapestLoop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-signboards-one-light-loo-run]]

Time complexity O(n log n + m · n / 64) hai aur extra space O(n² / 64) hai.

Aam galti: kisi loop wale sabse saste taar par ruk jaana. Uska teesra board bahut mehenga ho sakta hai.

**Nodes ko apni chahat ke kram me number do, phir pehla set bit khud chun leta hai.**
