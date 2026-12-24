## Samasya

**Students ke merge, move aur exit sambhalo, aur group ka size aur groups ki ginti batao.**

```text
Input   Output
4 6     2 2
1 1 2   1 3
1 1 3
2 1 4
4 2
3 4
4 1
```

Students 1, 2 aur 3 ek group hain. Student 1, 4 ke paas jaata hai, to 2 aur 3 ek jodi rehte hain, kul 2 groups. Phir 4 akela group banata hai, jisse 3 groups hote hain aur 1 akela rehta hai.

## Samasya samjho

- Move ya exit sirf ek student ko le jaata hai.
- Jis group me koi nahi wo gayab ho jaata hai.
- Student numbers wahi rehte hain, sirf jagah badalti hai.

> **Note:** Tree se node hatane par uske neeche wale students ke raaste toot jaate hain.

## Hal tak pahuncho

### Example 1: leader hi chala jaata hai

Students 5, 6 aur 7 ek group me hain jiska leader 5 ka node hai. Student 5 nikalta hai. Node khaali seat ban kar rehta hai taaki 6 aur 7 usi tak pahunchein. Uski ginti 3 se 2 hoti hai, aur 5 naye node par ginti 1 ke saath baithta hai.

**Kyun ye example?** Isse dikhta hai ki jaane wala wahi ho sakta hai jise sab point karte hain.

### Brute force

Har student ka label rakho aur ginne aur relabel karne ke liye saare students scan karo. 100000 students aur 50000 events par ye bahut slow hai.

### Optimal

Student aur node ko alag karo. Array node[x] batati hai ki x kahan baitha hai. Har leader apne tree ke asli students ginta hai. x ko nikaalne ke liye purane leader se 1 ghatao, naya node lo, aur use target se jodo ya akela chhodo. Groups ki running ginti rakho: merge par ya ginti 0 hone par kam, asli exit par zyada. Zyada se zyada q naye nodes bante hain.

## Code likho

Input padho, `groupLedger` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:students-switching-project-gro-run]]

Time complexity O(n + q · α(n + q)) hai aur extra space O(n + q) hai.

Aam galti: purane node ka parent badalna, jisse doosre students saath khinch jaate hain.

**Node ko kaat nahi sakte, par use ginna band kar sakte ho.**
