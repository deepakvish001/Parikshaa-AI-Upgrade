## Samasya

**Bade se chhoti list ke kitne scores ek range ke andar hain, aur wo block kahan se shuru hota hai?**

```text
Input            Output
5 3              3 2
90 80 80 70 60   1 1
70 80            0 0
85 100
61 69
```

Range 70 se 80 mein dono 80 aur 70 aate hain, seats 2, 3 aur 4 par, isliye jawab hai 3 students, seat 2 se shuru.

## Samasya samjho

- List bade se chhoti hai, aam order se ulti.
- Range ke dono sire shamil hain.
- Khaali block `0 0` likha jaata hai, wo jagah nahi jahan wo hota.

> **Note:** search ko wahi order use karna hai jo list ka hai.

## Hal tak pahuncho

### Example 1: dono siron par repeats

List 9 7 7 5 5 aur range 5 se 7 lo. Block ki pehli seat us pehle score par hai jo 7 se bada nahi hai: seat 2. Block us pehle score se pehle khatam hota hai jo 5 se chhota hai: aisa koi nahi, isliye seat 5 ke baad khatam. Yaani seat 2 se 4 students.

**Kyun ye example?** dono limits list mein repeat hain, isliye ek step pehle ya baad rukne wali search turant pakdi jaati hai.

### Brute force

Har mentor ke liye har seat dekho aur gino. 60000 seats aur 40000 mentors ke saath ye do hazaar million se zyada checks hain, bahut zyada.

### Optimal

Binary search mein list aur comparator ka order ek hona chahiye. `greater<int>()` ke saath `lower_bound(hi)` pehla score deta hai jo `hi` se upar nahi hai. `upper_bound(lo)` pehla score deta hai jo `lo` se neeche hai. Dono iterators ke beech ki doori ginti hai, aur `begin()` se doori plus ek seat hai. Har sire par lagbhag 16 steps lagte hain. Dono iterators barabar hon to range mein koi nahi.

## Code likho

Input padho, `seatRange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log n) hai aur extra space O(1) hai.

Aam galti: siron par `lower_bound` aur `upper_bound` ulta lagana, jisse theek `lo` ya `hi` wale students kho jaate hain.

**Descending list par `greater<int>()` do aur upar wali value pehle rakho.**
