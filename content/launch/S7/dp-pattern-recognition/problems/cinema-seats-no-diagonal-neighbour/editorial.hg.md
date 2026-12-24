## Samasya

**Dono niyamon ke andar sabse badi kul value wali seats chuno.**

```text
Input   Output
2 2     12
5 6
7 -1
```

Aage ki dono seats lene se peeche wali 7 tirchhe block ho jaati hai. Left column 5 + 7 = 12 deta hai, jo behtar hai.

## Samasya samjho

- Tooti seat kabhi nahi chuni ja sakti.
- Line wala niyam ek row ke andar chalta hai.
- Tirchha niyam sirf do padosi rows ke beech chalta hai.

> **Note:** Door wali rows ek doosre ko chhooti nahi, isliye sirf pichhli row yaad rakhni hai.

## Hal tak pahuncho

### Example 1: zigzag hall

Rows 1 9 1 aur 9 1 9 lo. Upar beech wala 9 lene se neeche ke dono 9 block hote hain. Neeche ke dono 9 lene se upar ka beech block hota hai par upar ke dono 1 mil jaate hain: 9 + 9 + 1 + 1 = 20.

**Kyun ye example?** Isse dikhta hai ki ek row ka best chunav agli row par tika hai.

### Brute force

Hall ki seats ka har set try karo. 1600 seats par ye namumkin hai.

### Optimal

Row ka chunav 8 bits tak ka mask hai. Teen lagaataar bits wale mask hata do, 149 bachte hain. Har row me mask tab chalta hai jab wo koi tooti seat na le. Uska best total uski apni value plus us pichhle mask ka best total hai jiska koi bit iske bits se ek kadam left ya right na ho. Kaun si jodiyan chalti hain, pehle se nikaal lo. Jawab aakhri row ke baad ki best value hai.

## Code likho

Input padho, `bestSeats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cinema-seats-no-diagonal-neigh-run]]

Time complexity O(r · M^2), M = 149 row choices hai aur extra space O(M) hai.

Aam galti: sirf ek shift check karna. Peeche wali seat left ya right dono taraf tirchhi ho sakti hai.

**Jab grid ki ek taraf chhoti ho, to poori row ko state banao.**
