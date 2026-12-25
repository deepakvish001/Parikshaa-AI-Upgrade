## Samasya

**Dino ki wo range batao jis par pul x theek ho sakta hai.**

```text
Input   Output
5 3 3   3 4
1 2
2 3
3 4
```

Do pul zaroori taur par pul 3 se pehle hain, to din 3 sabse pehla hai. Ek pul baad me zaroori hai, to din 4 sabse aakhri.

## Samasya samjho

- Rule chain se bhi lagta hai: `u` pehle `v` se aur `v` pehle `w` se, to `u` pehle `w` se.
- Jis pul ki `x` tak koi chain nahi, wo kisi bhi taraf ja sakta hai.
- Kahin bhi chakkar ho to poora kram nahi banta, jawab `-1 -1` hai.

> **Note:** Din saare n pulon ki ek line me jagah hain.

## Hal tak pahuncho

### Example 1: ek fork

4 pul lo, rules 1 se 3 aur 2 se 3, aur x barabar 3. Pul 1 aur 2 pehle aane chahiye, to sabse pehla din 3 hai. Pul 3 ke baad kuch zaroori nahi, par pul 4 use pehle rakha ja sakta hai, to aakhri din 4 hai.

**Kyun ye example?** Isse dikhta hai ki azaad pul range badhata hai.

### Brute force

Pulon ka har kram aazmao aur sahi wale rakho. Lagbhag das se zyada pul hon to kram bahut zyada ho jate hain.

### Optimal

Pehle un pulon ko baar baar hatao jo kisi ka intezaar nahi karte; koi pul kabhi na hate to chakkar hai. Warna `x` se rules ke ulte chalo aur mile pul gino, unhe `a` kaho. Aage chalo aur `b` gino. `a` pul pehle, phir `x` rakh sakte hain, to din `a + 1`. Ya `b` ko chhod kar sab pehle rakho, to din `n - b`. Har walk har rule ko ek baar chhooti hai.

## Code likho

Input padho, `turnRange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bridge-repair-earliest-latest-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: sirf wahi rules dekhna jinme `x` seedha likha hai. Lambi chain aur pulon ko ek taraf kar deti hai.

**Zaroori ancestors pehli jagah tay karte hain, zaroori descendants aakhri.**
