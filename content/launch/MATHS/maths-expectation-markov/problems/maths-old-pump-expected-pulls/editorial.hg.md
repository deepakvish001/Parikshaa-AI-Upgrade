## Samasya

**Pump chalne tak rassi ke jhatkon ki average ginti nikaalo.**

```text
Input           Output
5               858490148
10 20 50 0 25
```

Pehle chaar jhatkon tak pahunchne ke chances 1, 0.9, 0.72 aur 0.36 hain. Jhatka 4 kabhi kaam nahi karta, to jhatke 5 tak bhi 0.36 se pahunchte hain, aur wahan se average 4 jhatke lagte hain. Total 221/50 hai.

## Samasya samjho

- `a[i]` percent hai, to fail hone ka chance (100 − a[i]) / 100 hai.
- List n par rukti hai par jhatke nahi: a[n] dohraata rehta hai.
- Aakhri jhatke se pehle 0 chance ho sakta hai.

> **Note:** Jawab fraction hai, isliye use prime 998244353 modulo me print karte hain, jahan divide karna matlab inverse se guna karna.

## Hal tak pahuncho

### Example 1: kamzor pehla jhatka

Chances 50 aur 20 lo. Jhatka 1 hamesha lagta hai. Jhatke 2 tak 0.5 chance se pahunchte hain, aur wahan se har jhatka 0.2 chance se kaam karta hai, to average 5 jhatke lagte hain. Total 1 + 0.5 × 5 = 3.5 hai.

**Kyun ye example?** Isme bas ek badalta step aur phir dohraane wala hissa hai, to dono ideas dikhte hain.

### Brute force

k par rukne ke chance ka k guna exact fractions me jodna sahi hai, par fractions bahut bade ho jaate hain. Har k ke liye fail chances ka product dobara banana karib 5 billion steps leta hai.

### Optimal

Maano I(k) 1 hai agar jhatka k lagta hai. Jhatkon ki ginti I(1) + I(2) + ... hai, to uski expectation P(jhatka k lage) ka sum hai. Jhatka k tabhi lagta hai jab pehle k − 1 jhatke fail hon, yaani unke fail chances ka product. k ko 1 se n − 1 tak chalate hue ye product rakho aur har baar jodo. Jhatke n par pahunchne ke baad har jhatka same chance p se kaam karta hai. Tab intezaar W ke liye W = 1 + (1 − p) · W, kyunki fail ke baad hum usi haalat me hain. To W = 1/p. (Jhatke n tak pahunchne ka chance) × 100 / a[n] jodo.

## Code likho

Input padho, `expectedPulls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-old-pump-expected-pulls-run]]

Time complexity O(n) hai aur extra space O(1) extra hai.

Aam galti: Jhatke n ko aakhri try maan lena, jabki uska chance hamesha dohraata hai.

**Expected intezaar, abhi bhi intezaar me hone ke chances ka sum hai.**
