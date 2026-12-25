## Samasya

**Ek ek karke aane wale players apne group ke do batters aur ek bowler aane tak kaise wait karein?**

```text
Input     Output
4         wait
B B W B   wait
          in 1:1 2:1 3:1
          wait
          left 1
```

Sample 1 mein pehle do batters akele nahi ja sakte. Bowler group 1 poora karta hai, to teeno saath jaate hain. Chautha player group 2 shuru karta hai aur wait karta hai.

## Samasya samjho

- Group ko dono tarah ke players chahiye: sirf batters se kuch nahi khulta.
- Group aane ke order se tay hota hai, threads ke jaagne ke order se nahi.

> **Note:** Aane ke baad player ka group kabhi nahi badalta.

## Hal tak pahuncho

### Example 1: der se aaya bowler

Batters 1, 2 aur 3 aate hain. Unke group 1, 1 aur 2 hain. Ek bowler aata hai: batters 3 aur bowlers 1, to `min(3 / 2, 1)` yaani 1 group. Batters 1 aur 2 dekhte hain ki 1 unke group se kam nahi aur nikal jaate hain. Batter 3 ka group 2 hai, wo 1 dekh kar phir so jaata hai.

**Kyun ye example?** Teesra batter bhi jaagta hai aur use andar ghusna nahi chahiye.

### Brute force

Har thread ghoom ghoom kar pooch sakta hai ki kaafi players hain ya nahi, phir unhe ghata de. Do threads wahi players do baar ghata sakte hain, aur ghoomne mein processor barbaad hota hai.

### Optimal

Kuch wapas mat lo, sirf arrivals gino. Batter ka group usse pehle ki ginti se `batters / 2 + 1` hai, aur bowler ka group us samet bowlers ki ginti. Poore group `min(batters / 2, bowlers)` hain. Register karke thread baaki sabko jagata hai, phir `wait()` ke saath loop karta hai jab tak poore group uske group se kam hain. Condition har thread ki apni hai, isliye sabko jagana safe hai.

## Code likho

Ek `NetGate` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q^2) hai aur extra space O(1) hai.

Aam galti: `notify()` se jagana. Group ke do aur members wait kar rahe hain, to ek hamesha sota reh jaata hai.

**Aate hi group number tay ho to waiting condition bas ek comparison ban jaati hai.**
