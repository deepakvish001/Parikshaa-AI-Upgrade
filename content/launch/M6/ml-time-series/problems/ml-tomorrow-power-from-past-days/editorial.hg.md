## Samasya

**Har din ki row sirf pichhle dinon se banao, aur jo column ye niyam todta hai use theek karo.**

```text
Input            Output
1                2
5 2 2            50.000000 40.000000 47.000000 46.000000
1 3              46.000000 44.000000 48.000000 60.000000
40 44 50 46 60
```

Din 3 se theek pehle ke load 44 aur 50 hain, isliye mean 47 hai. Starter ne 50 aur 46 liye the, aur 46 to khud target hai.

## Samasya samjho

- Row mein wahi ho sakta hai jo us din se pehle ki shaam ko pata ho.
- Pehli row din `max(max(lags), window)` ki hai.
- Lag wale columns usi kram mein rehte hain jisme `lags` aaye.

> **Note:** Purane record ka test ye galti kharab score se nahi dikhata. Wo ise zaroorat se zyada achhe score se dikhata hai.

## Hal tak pahuncho

### Example 1: chhota paani ka pump

Loads 6, 8, 13, 9, ek lag 1 aur window 2. Din 2 ko lag 8, 6 aur 8 ka mean yaani 7, aur target 13 milta hai. Din 3 ko lag 13, 8 aur 13 ka mean yaani 10.5, aur target 9 milta hai.

**Kyun ye example?** Din 2 par ek uchhaal hai. Uski row mein mean 10.5 hota to aadha raaz pehle hi khul jaata.

### Brute force

Har din ke liye window phir se jodo. 8,000 din aur 200 din ki window par ye 1.6 million jod hain, seedhe loop mein dheema par sahi.

### Optimal

`total[i]` pehle `i` loads ka sum hai. Din `t - w` se `t - 1` ka sum `total[t] - total[t - w]` hai. Starter ne `total[t + 1] - total[t + 1 - w]` liya, jisse window ek din aage khisak kar target par aa gayi. Saare dinon ke array se ek hi indexing mein har row mil jaati hai.

## Code likho

Input padho, `power_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k) hai aur extra space O(n k) hai.

Aam galti: Sirf sabse bade lag se shuru karna. Window lambi ho to negative index series ke ant par ghoom jaata hai aur bina error ke bhavishya le aata hai.

**Jo number tum pichhli shaam ko nahi likh sakte the, uski jagah row mein nahi hai.**
