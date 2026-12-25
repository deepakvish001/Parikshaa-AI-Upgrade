## Samasya

**Byes wale knockout me do teams kis round me milengi aur usse pehle unhe kitne byes milenge, ye batao.**

```text
Input   Output
3       2 1
7 5 7   3 1
6 1 5   3 0
8 2 7
```

7 teams me teams 5 aur 7 ki round 1 me jodi nahi banti: 5, 6 se khelti hai aur 7 ko bye milta hai. Round 2 me wo 3rd aur 4th khadi hain, to khelti hain. Byes 1 hai.

## Samasya samjho

- Jodiyan line ke aage se banti hain.
- Odd ginti me aakhri team aaram karti hai.
- Byes sirf milne wale round se pehle ginte hain.

> **Note:** Sirf in do teams ki positions matter karti hain, baaki teams ki nahi.

## Hal tak pahuncho

### Example 1: nau teams, aakhri wali intezaar karti hai

9 teams, a = 9 aur b = 1 lo. Round 1: team 9 ko bye, line me 5 bache. Round 2: wo 5 me aakhri hai, phir bye, line 3. Round 3: 3 me aakhri, phir bye, line 2. Round 4 me team 1 aur 9 khelti hain. Jawab round 4, byes 3.

**Kyun ye example?** Isme dikhta hai ki odd line me aakhri rehne par byes jud sakte hain.

### Brute force

Teams ki poori list rakhkar round-dar-round khilao. 10^9 teams me ek billion entries chahiye.

### Optimal

Positions 0 se gino. Jodiyan (0,1), (2,3) aur aage hain, to position p ka winner p // 2 par jaata hai. Nayi size (size + 1) // 2 hai, jisme aaram wali team bhi rehti hai. Dono teams tab khelti hain jab dono ka p // 2 barabar ho. Bye position size - 1 ko milta hai jab size odd ho. Har round size aadhi hoti hai, to karib 30 steps kaafi hain.

## Code likho

Input padho, `meetRound` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-knockout-meeting-round-b-run]]

Time complexity O(t log n) hai aur extra space O(1) hai.

Aam galti: size ko neeche round karna, ya milne ke baad wale byes bhi ginna.

**Positions ko aadha karne se knockout me team ka raasta milta hai, aur steps ki ginti logarithm hai.**
