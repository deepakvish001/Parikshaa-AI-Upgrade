## Samasya

**Wo jobs batao jo har allowed order me usi din aati hain.**

```text
Input   Output
4 4     2
1 2     1 4
1 3
3 4
2 4
```

Sample 1 me job 1 sabse pehle aur job 4 sabse baad me aani hi hai. Jobs 2 aur 3 ke beech koi rule nahi, to har ek din 2 ya din 3 le sakti hai. Jawab jobs 1 aur 4 hai.

## Samasya samjho

- Rule chain se bhi lagta hai: `a`, `c` se pehle aur `c`, `b` se pehle ho to `a`, `b` se pehle hi hoga.
- Job tabhi pakki hai jab har doosri job usse bandhi ho, pehle ya baad me.
- Rules me loop ka matlab koi order nahi.

> **Note:** Dobara aaye rules se kuch nahi badalta.

## Hal tak pahuncho

### Example 1: do raaste jo phir milte hain

Jobs 5, 6, 7, 8 aur rules 5-6, 5-7, 6-8. Job 5 har order me pehli hai, to din 1 pakka. Job 6 aur 7 ke beech rule nahi, aur job 8, job 7 se pehle ya baad ho sakti hai. Sirf job 5 pakki hai.

**Kyun ye example?** Job 7 ek order me fixed lagti hai, par doosra order use khiska deta hai.

### Brute force

Har job se aage aur peeche search karo, aur dekho ki dono milkar saari jobs cover karein. Ye 100000 cheezon par lagbhag 50000 searches hain, bahut slow.

### Optimal

Khule rules ke bina wali jobs lete hue koi bhi ek order banao. Koi job kabhi free na ho to -1 print karo. Pakki job is order me apni hi place i par rahegi. Use place i ke baad ki har job tak le jaana chahiye. Ye theek tab hota hai jab har baad wali job par place i ya aage ki kisi job se seedha rule ho, kyunki tab peeche chalte hue i tak pahunch jaate hain. To har place ke liye us par rule dene wali sabse aakhri place rakho aur suffix minimum lo. Usi tarah ulta, har pehle wali job ka rule place i ya pehle ki job par jaana chahiye, jo sabse pehle targets ka running maximum check karta hai.

## Code likho

Input padho, `certainJobs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dry-dock-jobs-with-a-certain-d-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: job ko sirf isliye pakka maanna ki us waqt wahi akeli ready thi. Koi pehle wali job ab bhi uske paar khisak sakti hai.

**Ek order aur do running extremes, saare orders ke sawaal ka jawab de dete hain.**
