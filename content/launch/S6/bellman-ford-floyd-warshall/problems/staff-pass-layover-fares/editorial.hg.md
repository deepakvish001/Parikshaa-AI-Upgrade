## Samasya

**Aise sabse saste fare ke sawaalon ka jawab do jahan plane sirf airports 1 se t par badal sakte hain.**

```text
Input    Output
4 5 3    20
1 2 4    8
2 3 4    2
1 4 1
4 3 1
1 3 20
1 3 0
1 3 2
1 3 4
```

Ek hi jodi teen baar poochhi gayi hai. Bina badle fare 20 hai, airport 2 khulne par 8, aur airport 4 khulne par 2.

## Samasya samjho

- `t` sirf trip ke beech wale airports par rok lagata hai, dono siron par nahi.
- Level 0 matlab direct flight ya kuch nahi.
- Airport se khud tak ka trip har level par 0 ka hai.

> **Note:** Rok numbers par hai, aur all-pairs table beech ke stops number ke order me hi jodti hai. Is ittefaq ko zaaya mat karo.

## Hal tak pahuncho

### Example 1: level se farak

3 airports lo: 2 se 1 ki flight 3, 1 se 3 ki 3, aur 2 se 3 ki 9. Level 0 pass 2 se 3 ke 9 deta hai. Level 1 pass airport 1 par badal sakta hai aur 6 deta hai.

**Kyun ye example?** Isme ek airport khulta hai aur usi se ek jawab badalta hai.

### Brute force

Har sawaal ke liye sirf allowed badlav ke saath network phir se search karo. 50000 sawaal aur 5000 flights ke saath ye time limit se bahut bahar hai.

### Optimal

Table direct flights se shuru karo, yahi level 0 ka jawab hai. Airport k ko har jodi ke liye beech ka stop allow karne se level k - 1 ki table level k ki ban jaati hai. To sawaalon ko t ke hisaab se buckets me daalo, aur step t ke baad poore bucket ka jawab table se do. n cube ka ek hi run har level ke kaam aata hai.

## Code likho

Input padho, `passFares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:staff-pass-layover-fares-run]]

Time complexity O(n³ + q) hai aur extra space O(n² + q) hai.

Aam galti: pehle poori table chalana aur phir jawab dena. Tab har level ki jaankari ja chuki hoti hai, aur har jawab aisa aata hai jaise t = n ho.

**k steps ke baad all-pairs table khud ek jawab hai: sirf pehle k nodes se guzarne wale raaste.**
