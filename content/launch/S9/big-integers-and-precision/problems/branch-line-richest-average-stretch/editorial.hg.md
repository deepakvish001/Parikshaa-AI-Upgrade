## Samasya

**Har station ke liye station 1 ki taraf sabse bade average wale stretch ki length batao.**

```text
Input       Output
5           1 2 1 3 1
4 1 5 2 6
1 2 2 1
```

Station 4, 2 se juda hai, jo 1 se juda hai. Upar jaate gains 2, 1, 4 hain, to averages 2, 1.5 aur 7/3 hain.

## Samasya samjho

- Stretch `v` se shuru hota hai aur sirf station 1 ki taraf jaata hai.
- `gain[i]` negative ho sakta hai.
- Barabar average par lamba stretch liya jaata hai.

> **Note:** `10^12` ke paas wale gains me do averages solahve digit ke baad hi alag ho sakte hain.

## Hal tak pahuncho

### Example 1: chaar stations ki ek line

Line me gains 2, 9, 1, 8 lo. Station 4 par upar jaate averages 8, 4.5, 6 aur 5 hain, to station 4 akela best hai. Station 3 par 1, 5 aur 4 hain, to do stations best hain.

**Kyun ye example?** Chhota station jawab me tabhi rehta hai jab uske peechhe koi ameer station ho, isliye best length uchhalti hai.

### Brute force

Har station se upar chalo aur har average compare karo. 20000 stations ki line aur 20000 leaves par ye lagbhag 400 million steps hai.

### Optimal

`S(v)` station 1 se `v` tak ka jod hai, aur `v` ko point (depth, S) do. Stretch ka average pehle wale point se is point tak ka slope hai. Sabse bada slope pehle wale points ki lower convex chain ke aakhri point se aata hai. Point tab tak hatao jab tak uske pehle ka slope uske baad wale slope se kam nahi; isse tie par lamba bhi bachta hai. Tree me ek-ek karke pop karna sasta nahi, isliye cut binary search se dhoondo, wahan `v` likho, purani entry aur size note karo, aur jaate waqt wapas rakho. Slopes ko `__int128` me cross multiply karke compare karo, lagbhag `3 × 10^21` tak.

## Code likho

Input padho, `bestStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:branch-line-richest-average-st-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: tree ke andar ek-ek pop karna, ya restore karna bhool jaana.

**Stack ko undo karne ke liye ek overwrite aur ek size kaafi hai.**
