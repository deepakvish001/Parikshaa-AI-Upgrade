## Samasya

**Un boats ke groups gino jo message pahuncha sakti hain, aur sabse bada group batao.**

```text
Input   Output
5 3 3   2 3
1 4
9 8
4 1
2 2
10 7
```

Sample 1 me (1, 4) wali boat (2, 2) se aur (2, 2) wali (4, 1) se baat karti hai. (9, 8) aur (10, 7) aapas me baat karti hain par kisi aur se nahi. To 2 groups hain aur sabse bade me 3 boats.

## Samasya samjho

- Dono limits ek saath poori honi chahiye.
- Limit ke barabar bhi chalta hai.
- Ek hi position wali boats hamesha baat kar sakti hain.

> **Note:** Seedhe pairs lagbhag 80 crore ho sakte hain, to unki list banana mumkin nahi.

## Hal tak pahuncho

### Example 1: east ki taraf teen boats

X = 5 aur Y = 5 lo, boats (0, 0), (4, 4) aur (8, 0). Pehli do baat kar sakti hain. Teesri doosri se baat kar sakti hai, pehli se nahi. Teeno ek group hain.

**Kyun ye example?** Teesri boat pehli tak sirf beech wali ke zariye pahunchti hai.

### Brute force

Saare pairs test karke jodo. 40000 boats par ye 80 crore tests hain.

### Optimal

East position se sort karo. Boat aane par un pehle ki boats ko dekho jinki north position `y` aur `y + Y` ke beech hai. Jo east me bhi X ke andar hain wo sab aapas me X aur Y ke andar hain, to pehle hi jud chuki hain. Unme se ek se jodna kaafi hai, aur sabse nayi wali ke X ke andar hone ka chance sabse zyada hai. Har north position ki sabse nayi boat rakhne wala tree range maximum se ye bata deta hai. `y - Y` se `y` ke liye bhi yahi karo.

## Code likho

Input padho, `radioGroups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fishing-boats-that-can-pass-me-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: height me sabse paas wali boat dekhna. Wo bahut purani ho sakti hai, jabki thodi door wali nayi ho.

**Jab kisi point ke padosi aapas me jude hon, to unse ek edge kaafi hai.**
