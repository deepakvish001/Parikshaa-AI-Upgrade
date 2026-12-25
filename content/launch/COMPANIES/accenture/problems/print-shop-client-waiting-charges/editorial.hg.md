## Samasya

**Files ka aisa order banao ki intezaar ka payment sabse kam ho, aur total tatha clients ka order batao.**

```text
Input   Output
3 4 2   95
3 1 4   3 1 2
1 4
2 1
1 3
3 5
```

Clients ki jobs 9, 3 aur 7 minute ki hain. Client 3 ke har rupaye par minutes sabse kam hain. Clients 1 aur 2 dono 3 minute per rupaya par barabar hain, to chhota number pehle.

## Samasya samjho

- Client ko uski aakhri file tak paise milte hain, to uski pehle wali files ka akele koi kharcha nahi.
- Har client badalne par `s` minute lagte hain, pehli baar bhi.
- Total 32 bit se bada ho sakta hai.

> **Note:** Files mix kar sakte ho, par mix karne se kabhi fayda nahi. Client ki pehle wali files ko uski aakhri file ke paas le jaane se koi der se finish nahi hota.

## Hal tak pahuncho

### Example 1: do clients jahan file order dhokha deta hai

`s` = 0 lo, client 1 ka rate 10 aur files 1 aur 50 minute ki, client 2 ka rate 9 aur do files 10 minute ki. Jobs 51 aur 20 minute ki hain. Client 2 pehle ho to 180 + 710 = 890. Client 1 pehle ho to 510 + 639 = 1149.

**Kyun ye example?** Akeli 1 minute wali file bahut sasti lagti hai, phir bhi client 1 ko rukna chahiye.

### Brute force

Files ka har order try karke kharcha gino. Lagbhag das se zyada files par orders bahut zyada ho jaate hain.

### Optimal

Har client `s` aur apne minutes ke jod wali ek job ban jaata hai. Do padosi jobs A aur B dekho: unhe badalne par sirf unhi ka payment badalta hai. A pehle tabhi behtar hai jab `time[A] * rate[B] < time[B] * rate[A]`. Ye niyam consistent hai, to sab jobs isi se sort karo, barabari client number se todo, aur ek chalti ghadi ke saath ek pass karo.

## Code likho

Input padho, `pressOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:print-shop-client-waiting-char-run]]

Time complexity O(m + n log n) hai aur extra space O(n + m) hai.

Aam galti: ye niyam akeli files par lagana. Jo file client ki aakhri nahi hai, uske akele koi paise nahi lagte.

**Pehle pata karo paise asal me kis cheez ke lag rahe hain, phir time per rupaya se sort karo.**
