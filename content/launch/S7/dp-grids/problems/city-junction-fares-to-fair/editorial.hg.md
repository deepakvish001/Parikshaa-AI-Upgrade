## Samasya

**Har sadak ka kiraya ho, to upar-baayein se neeche-daayein junction tak sabse sasta safar nikaalo.**

```text
Input   Output
2 3     10
4 1
2 6
3 9 5
```

East, east aur south ke 4, 1 aur 5 milkar 10 hote hain, teeno raaston me sabse kam.

## Samasya samjho

- `n × (m - 1)` east sadakein aur `(n - 1) × m` south sadakein hain.
- Sirf use ki hui sadak ka paisa lagta hai.
- Auto kabhi west ya north nahi jaate.

> **Note:** Dono tarah ki sadakein alag di gayi hain, isliye indexes dhyan se lagao.

## Hal tak pahuncho

### Example 1: ek chaukor block

2 by 2 shahar lo, east kiraye 3 aur 2, south kiraye 1 aur 8. Junction (0,1) ka kharch 3 aur (1,0) ka 1. Aakhri junction par 1 + 2 = 3 aur 3 + 8 = 11 me chhota, yaani 3.

**Kyun ye example?** Isse ek junction me aane ke dono tareeke apni sadak ke saath dikhte hain.

### Brute force

Har junction par dono sadakein try karo. 200 rows aur columns par raaston ki ginti me karib 119 digits hote hain.

### Optimal

Har junction par west se ya north se aate hain. Wahan sabse kam kharch `west cost + east sadak` aur `north cost + south sadak` me chhota hai. Row by row bharo; `m` length ka ek array pehle upar wali row aur phir abhi wali row rakhta hai.

## Code likho

Input padho, `cheapestTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:city-junction-fares-to-fair-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: hamesha saamne wali sasti sadak lena, jo aage mehengi sadakon par le ja sakti hai.

**Jab daam moves par ho, to jo move liya uska daam jodo.**
