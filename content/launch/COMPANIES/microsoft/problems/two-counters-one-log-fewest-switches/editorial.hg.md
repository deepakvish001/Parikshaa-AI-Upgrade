## Samasya

**c ko dono counters ki strings me aise baanto ki padosi letters ka counter sabse kam baar badle.**

```text
Input   Output
ab      3
cd
acbd
```

Pehle sample me c acbd hai, to a ko a aur b lena hi padega, aur b ko c aur d. Counters baari baari aate hain, yaani 3 changes.

## Samasya samjho

- `a` aur `b` dono `c` ke andar apna order rakhte hain.
- Change `c` ke do padosi letters ke beech gina jaata hai.
- Agar koi split nahi hai to jawab `-1` hai.

> **Note:** Har letter ki ginti sahi hona kaafi nahi; order bhi matter karta hai.

## Hal tak pahuncho

### Example 1: ek hi counter par rehna jaal hai

a = ab, b = ac aur c = acab lo. Pehla a kisi bhi counter ka ho sakta hai. Agar a ka ho, to agla c na b hai na a ke agle letter se milta, to fail. Isliye wo b ka hai, c ke saath, phir a, b counter a se. Sirf 1 change.

**Kyun ye example?** Jo greedy ek counter pakad kar usi par rehta hai wo yahan galat chunta hai, to dono choice rakhne ki zaroorat dikhti hai.

### Brute force

c ki kaunsi positions pehle counter ki hain ye chuno, dono strings check karo aur changes gino. Choices 2 ki power 2000 jaisi badhti hain.

### Optimal

a ke i aur b ke j letters ke baad c ke theek pehle i + j letters use hue hain. Agla letter 1 tabhi mangta hai jab uska counter pichhle se alag ho. To har (i, j) ke liye do values rakho: aakhri letter a ka ho to best, aur b ka ho to best. Dono pichhli cell se banti hain, switch par plus 1. Har ek ki ek row kaafi hai.

## Code likho

Input padho, `fewestSwitches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-counters-one-log-fewest-sw-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: har cell me ek hi value rakhna, jisse tie par doosra counter kho jaata hai.

**Jab cost pichhli choice par depend kare, to us choice ko state me daalo.**
