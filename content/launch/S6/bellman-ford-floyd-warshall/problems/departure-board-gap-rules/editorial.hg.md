## Samasya

**Windows aur gap rules ke andar har flight ka sabse jaldi departure minute nikaalo, ya batao ki ho nahi sakta.**

```text
Input             Output
4 4               40 70 90 55
0 0 90 0
200 200 200 200
1 2 3 20
1 1 4 15
1 1 2 30
2 1 3 50
```

Flight 3 90 par majboor hai. Ye flight 1 ko 40 tak kheenchti hai, jo phir flights 2 aur 4 ko 70 aur 55 par dhakelti hai.

## Samasya samjho

- "At least" baad wali flight ko dhakelta hai; "at most" pehle wali ko.
- Window ek starting value aur ek chhat deti hai.
- Saare rules ek saath poore hone chahiye, ek ek karke nahi.

> **Note:** Times ready minute se sirf aage badhte hain, aur utna hi jitna koi rule maange. Isiliye result sabse jaldi wala hai.

## Hal tak pahuncho

### Example 1: kheenchne wala at most rule

Flights 1 aur 2 lo, ready minutes 0 aur 50, rule: 2, 1 ke zyada se zyada 20 baad. Flight 2 50 par rehti hai, aur flight 1 ko 30 par jaana padta hai.

**Kyun ye example?** Kai solutions sirf doosri flight ko late karte hain aur bhool jaate hain ki pehli ko bhi hilna hai.

### Brute force

Flight ka minute us par khatam hone wali gaps ki sabse lambi chain hai, to har flight se bina repeat wali har chain chalo, pehle ye check karke ki kisi ghere ka total positive na ho. Chains ki ginti phat jaati hai, to ye sirf chhote cases check karne ke kaam ka hai.

### Optimal

Rule 1 ko t[v] ≥ t[u] + d aur rule 2 ko t[u] ≥ t[v] - d likho. Dono kehte hain "ek minute doosre plus gap se kam nahi". t = ready se shuru karo. Saare rules par pass karke chhota minute badhao. Values ready minute se gaps ki sabse lambi chains hain, aur kaam ki chain me n se kam rules hote hain. To n rounds ke baad bhi badlav ho to rules ka koi ghera positive total wala hai aur jawab nahi. Koi minute apne last se upar jaaye to bhi NO.

## Code likho

Input padho, `departureTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:departure-board-gap-rules-run]]

Time complexity O(n · m) hai aur extra space O(n + m) hai.

Aam galti: "at most" ko sirf aakhri check maanna. Wo bhi ek rule hai jo pehli flight ko hila sakta hai.

**Difference rules edges hain, aur sabse jaldi wala hal longest path hai.**
