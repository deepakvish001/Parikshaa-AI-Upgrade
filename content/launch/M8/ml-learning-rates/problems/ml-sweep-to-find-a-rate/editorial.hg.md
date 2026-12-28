## Samasya

**Badhte rate wala test run padho: losses smooth karo, jahan run toota wahan kaato aur wo rate dhoondho jahan loss sabse tezi se girta hai.**

```text
Input                  Output
1                      6 2 -4.000000000 -2.533333333
7 0.000001 1 0.5 4 1
8 8 1 2 0.125 2 30
```

Loss 30 step 6 par run ko tod deta hai. Steps 1 se 4 mein smooth loss step 2 ke aas paas sabse zyada girta hai, logarithm ki do units mein 8 se 2.9333 tak.

## Samasya samjho

- `kept` steps ki ginti hai, isliye aakhri bacha step `kept - 1` hai.
- Jis step par run toota, wo bhi hataya jaata hai.
- `skip` pehle bache step se aur aakhri bache step se gina jaata hai.

> **Note:** Sabse kam loss wala rate achhi pasand nahi hai. Wo us jagah ke bagal mein hai jahan training tootti hai. Sabse tez dhalaan usse kaafi pehle hoti hai.

## Hal tak pahuncho

### Example 1: beta 0.5 ke saath teen losses

Losses 6, 3, 0. Weighted sums 6, phir 0.5 · 6 + 3 = 6, phir 0.5 · 6 + 0 = 3 hain. Weights ke sum 1, 1.5 aur 1.75 hain. Smooth losses 6, 4 aur 1.714 hain. 0 se shuru hone wala average bina sudhaar ke 3, 3 aur 1.5 deta: pehla loss aadha dikhta.

**Kyun ye example?** Isme dono running sums dikhte hain, aur ye bhi ki doosre ke bina kya bigadta hai.

### Brute force

Har step ke liye saare weights likho. 100,000 steps par ye 5 billion products hain.

### Optimal

Ek step aage jaane par har purana weight `beta` se multiply hota hai aur weight 1 ke saath ek naya loss judta hai. Isliye do numbers kaafi hain: weighted sum aur weights ka sum. Sabse chhota smooth loss bhi rakho aur pehle toote step par ruko. Logarithms barabar doori par hain, isliye `lo` aur `hi` ke logarithms ke beech `np.linspace` unhe de deta hai. Phir sab slopes khiske hue arrays ka ek subtraction hain.

## Code likho

Input padho, `read_sweep` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `skip` ko poore record ke ant se ginna. Kaatne ke baad aakhri bache steps wahi hain jahan loss mudne lagta hai, aur unhe chhodna hai.

**Imaandaari se smooth karo, pehle kaato, aur uske baad hi sabse tez dhalaan dhoondho.**
