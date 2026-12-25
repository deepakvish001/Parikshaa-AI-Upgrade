## Samasya

**Jodo ki har student raaste ke paas walon ke liye kitni der wait karta hai.**

```text
Input       Output
5           4
3 1 4 2 5
```

Times 3, 1, 4, 2, 5 se nikalne ke time 3, 3, 4, 4, 5 milte hain.

## Samasya samjho

- Student 1 raaste ke paas hai aur kabhi wait nahi karta.
- Jo abhi likh raha hai use koi paar nahi kar sakta.
- Chalne me time nahi lagta.

> **Note:** Total 32 bits se bahut upar ja sakta hai.

## Hal tak pahuncho

### Example 1: ek dheema student

Times 2, 7, 3, 5 par students 2, 7, 7, 7 par nikalte hain. Waits 0, 0, 4 aur 2 hain, to total 6.

**Kyun ye example?** Aakhri student wait karta hai, jabki uske aage wale ne pehle khatam kiya tha.

### Brute force

Har student ke liye aage ke sabko check karo. Ye quadratic hai.

### Optimal

Student tab nikalta hai jab raaste se uske tak ke students me sabse der wala khatam kar le. Wo `t[1..i]` ka maximum hai. Deewar ki taraf chalte hue ye maximum rakho aur har student ke liye `maximum - t[i]` jodo.

## Code likho

Input padho, `totalWaiting` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:single-aisle-exam-row-waiting-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf theek aage wale student se compare karna.

**"Mere se pehle koi bhi rok sakta hai" matlab prefix maximum.**
