## Samasya

**Har station ke liye terminus ke raaste par pehla zyada busy station nikaalo.**

```text
Input         Output
6             0 3 1 3 1 4
9 4 7 5 8 4
1 3
3 2
2 4
4 6
3 5
```

Station 6 (crowd 4) station 4 se poochta hai, jiski crowd 5 badi hai, to jawab 4. Station 3 ka helper terminus hai, crowd 9.

## Samasya samjho

- Terminus tree ka root hai.
- Sirf uski taraf ke raaste wale stations gine jaate hain.
- Barabar crowd se madad nahi milti.

> **Note:** Tree 40000 stations ki ek line bhi ho sakta hai, to gehri recursion risky hai.

## Hal tak pahuncho

### Example 1: barabar values wali line

Line 1, 2, 3, 4 lo jinki crowds 9, 6, 6, 2 hain. Station 2 ko terminus milta hai. Station 3, barabar wale station 2 ko paar karke terminus paata hai. Station 4 ko station 3 milta hai.

**Kyun ye example?** Isse strict rule dikhta hai, aur ye bhi ki paas wala barabar station neeche walon ke liye purane ki jagah le leta hai.

### Brute force

Har station se upar chalo. Girti crowd wali lambi line ke end par bahut stations latke hon to karodon steps lagte hain.

### Optimal

Root se raaste par jo ancestor kisi paas wale se zyada busy nahi, wo neeche bekaar hai. To kaam wale ancestors ki crowd strictly girti hai, aur binary search `crowd[v]` se bada aakhri wala dhoondh leta hai. `v` ko uske theek baad rakho, baaki apne aap kat jaata hai. Sirf ek array cell aur length badalti hai, to dono save karo aur `v` se nikalte waqt wapas laao. Apne stack se chalo, aur children se pehle leave marker daalo.

## Code likho

Input padho, `busierStation` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-busier-station-towards-t-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: undo bhool jaana, jisse ek branch dusri ke stations dekhti hai.

**Jis stack ko wapas peeche jaana ho, wo bahut pop karne ki jagah ek cell overwrite kar sakta hai.**
