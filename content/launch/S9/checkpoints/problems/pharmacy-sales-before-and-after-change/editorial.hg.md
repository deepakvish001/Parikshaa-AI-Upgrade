## Samasya

**Har gap par batao ki `w` codes wale dono blocks kitne alag hain, aur sabse chhoti value aur uski ginti do.**

```text
Input               Output
9 3                 0 1
1 2 3 2 1 3 3 1 5
```

Pehle gap ke blocks 1 2 3 aur 2 1 3 hain, jinme wahi codes hain, to difference 0 hai. Koi aur gap 0 tak nahi pahunchta.

## Samasya samjho

- Block ek thaila hai: bas ye matter karta hai ki har code kitni baar hai.
- Difference baad wale block ki extra copies ki ginti hai, saare codes milakar.
- `n - 2w + 1` gaps dekhne hain.

> **Note:** Dono blocks ka size barabar hai, to ek taraf ki extra copies hamesha kam copies ke barabar hoti hain.

## Hal tak pahuncho

### Example 1: ek repeat hone wala joda

`w = 2` aur codes 5 5 5 6 6 lo. Pehla gap 5 5 ko 5 6 se milata hai: ek badlav. Doosra gap 5 5 ko 6 6 se: do badlav. To sabse chhota difference 1 hai, ek baar.

**Kyun ye example?** Ek hi code kai baar aata hai, to copies ginne par hi sahi jawab aata hai.

### Brute force

Har gap ke liye dono blocks dobara gino. `n = 100000` aur bade `w` par ye arbon steps hain.

### Optimal

Har code ke liye `d` = baad ki ginti minus pehle ki ginti rakho, aur `extra`, yaani positive `d` ka sum. Gap ek step khiskta hai to sabse purani entry pehle wale block se nikalti hai (`+1`), ek entry baad se pehle me jaati hai (`-2`), aur ek nayi baad wale block me aati hai (`+1`). Kisi ek `d` ke har badlav par `extra` uske positive hisse jitna badalta hai. Teeno badlav ke baad `extra` ko best se milao.

## Code likho

Input padho, `calmest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pharmacy-sales-before-and-afte-run]]

Time complexity O(n) hai aur extra space O(largest code) hai.

Aam galti: sirf ye dekhna ki kaunse codes maujood hain, ya step ke beech me `extra` padh lena.

**Window khiske to jawab ke hisse update karo, dobara mat gino.**
