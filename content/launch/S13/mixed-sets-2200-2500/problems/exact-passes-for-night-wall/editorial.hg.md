## Samasya

**Theek k pehredaar aise chuno ki har ghante par pehra ho aur kul pay sabse kam ho.**

```text
Input   Output
6 4 2   4
1 4 2
4 6 2
1 6 5
2 5 1
```

Theek 2 pass istemaal karne hain. Pehredaar 1 aur 2 saare ghante 4 me cover karte hain. Cover karne wale baaki har jode me pehredaar 3 hai aur wo kam se kam 6 leta hai.

## Samasya samjho

- Shifts overlap kar sakti hain, aur bekaar pehredaar bhi chal jaate hain.
- Jo shift doosri ke khatam hote hi shuru hoti hai, wo koi gap nahi chhodti.
- Jawab `-1` hai jab kisi ghante par pehra ho hi nahi sakta, ya jab best cover ko bhi `k` se zyada chahiye.

> **Note:** Pehredaaron ki har ginti ke liye `f` ko sabse kam pay maano. Shifts intervals hain, isliye `f` convex hai: har agla pehredaar kam bachaata hai ya zyada kharch karta hai.

## Hal tak pahuncho

### Example 1: sabse sasta cover best chunaav ka hissa nahi hai

6 ghante lo, ek shift 1-6 pay 4 ki, aur shifts 1-2, 3-4, 5-6 pay 2 ki har ek. Ek pehredaar ke saath pay 4 hai. Teen ke saath chhoti shifts 6 leti hain, aur lambi shift do chhoti ke saath 8 leti hai.

**Kyun ye example?** Sabse saste cover me saste pehredaar jodne se 8 aata hai, par sahi 6 hai.

### Brute force

`m` me se `k` pehredaaron ke saare chunaav try karo. 40 pehredaar bhi billions of chunaav dete hain.

### Optimal

Har pay me ek hi fee jodo aur `k` ko bhool jao. Badi fee se pehredaar kabhi badhte nahi. Wo sabse chhoti fee binary search karo jis par sabse sasta chunaav, barabari me kam pehredaar wala, zyada se zyada `k` leta hai. Jawab uska kharch minus `k` guna fee hai. Ek fee ke liye pehle har negative keemat wala pehredaar lo: wo bekaar ho tab bhi faayda deta hai. Cover me uski keemat phir 0 hai. Shifts ko pehle ghante ke kram me dekho. Heap wo sabse sasti chain deta hai jo pichhle ghante tak pahunchti hai, aur jaldi khatam hone wali chains heap se nikal jaati hain.

## Code likho

Input padho, `leastPay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exact-passes-for-night-wall-run]]

Time complexity O(m log m · log(m · P)), P is the largest pay hai aur extra space O(m) hai.

Aam galti: sirf 0 ya usse badi fees lena. Isse "zyada se zyada k" solve hota hai, "theek k" nahi.

**Jab best kharch cheezon ki ginti me convex ho, to har cheez par fee ginti ki jagah le leti hai.**
