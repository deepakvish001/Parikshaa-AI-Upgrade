## Samasya

**Halts ke wo jode gino jinke route me zyada se zyada `d` sections hon.**

```text
Input   Output
6 3     1
2 3
4 5
0 6
0 0
0 0
0 0
```

Halts 4 aur 5 station 2 par ek-ek section me milte hain, kul 2. Halt 6 junction 1 ki doosri taraf hai, dono se 4 sections door, to sirf ek joda ginta hai.

## Samasya samjho

- `left[i]` aur `right[i]` station `i` se ek section aage ke stations hain.
- Halt me dono `0` hote hain; ek line wala junction 1 halt nahi hai.
- Joda ek hi baar gina jaata hai, chahe pehle koi bhi halt lo.

> **Note:** `d` zyada se zyada 10 hai, isliye sirf bahut chhoti doori yaad rakhni hai.

## Hal tak pahuncho

### Example 1: ek taraf do halts aur doosri taraf ek

Station 1 ke neeche stations 2 aur 3 lo, jahan 2 ke neeche do halts hain aur 3 halt hai, aur d = 3. Station 2 par dono halts 0 + 0 + 2 = 2 sections dete hain, ek joda. Station 1 par left me doori 1 par 2 halts hain aur right me doori 0 par 1 halt, to har route 1 + 0 + 2 = 3 hai. Do aur jode, kul teen.

**Kyun ye example?** Har joda sirf ek station par aata hai, jahan uska route mudta hai.

### Brute force

Har halt se shuru karke railway par phailo aur d ke andar ke halts gino. 50000 halts aur 100000 stations par ye billions steps hain.

### Optimal

Station n se 1 tak chalo, taaki dono aage wale stations taiyaar hon. `far[node][k]` neeche k sections door halts ki ginti hai. Halt me doori 0 par ek hai. Baaki station apni dono taraf ki ginti ko ek se khiskata hai. Aage badhne se pehle har `a + b + 2 ≤ d` ke liye left ki `a` wali ginti ko right ki `b` wali se guna karke jawab me jodo. `d` ya usse zyada doori chhod do, kyunki wo kabhi joda nahi bana sakti.

## Code likho

Input padho, `leafPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-railway-nearby-halt-pa-run]]

Time complexity O(n · d^2) hai aur extra space O(n · d) hai.

Aam galti: mod wale station se dono taraf jodne wale do sections bhoolna, aur `a + b ≤ d` check karna.

**Joda us station par gino jahan uska route mudta hai.**
