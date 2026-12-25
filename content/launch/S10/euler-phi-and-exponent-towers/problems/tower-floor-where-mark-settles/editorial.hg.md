## Samasya

**Sabse neechi manzil batao jisse dial ka mark badalna band ho jaye, aur wo mark.**

```text
Input   Output
1       3 87
3 100
```

a = 3 aur m = 100 me manzilen 3, 27, 87, 87 dikhati hain. To H 3 hai aur mark 87.

## Samasya samjho

- Manzil 1 `a` hai, aur har upar wali manzil `a` ki power me neeche wali hai.
- Sirf `m` ka remainder dikhta hai.
- Do manzil ka ek jaisa hona kaafi nahi: upar ki saari manzilen milni chahiye.

> **Note:** Manzil ke numbers ban hi nahi sakte. Bas remainders aur ye pata hona chahiye ki number chhota hai ya nahi.

## Hal tak pahuncho

### Example 1: 10 marks wale dial par 2 ka tower

Numbers 2, 4, 16, 65536 aur phir bahut bade hain. Modulo 10 ye 2, 4, 6, 6 dikhate hain. Aage ki har manzil bhi 6 dikhati hai, to H 3 aur mark 6 hai.

**Kyun ye example?** Base ka 10 ke saath common factor hai, to seedha Euler theorem yahan lag nahi sakta.

### Brute force

Har modulus ke liye dekho ki `a` ki powers kahan se repeat hoti hain aur exponent ko us cycle me lao. Har manzil par karib m steps lagte hain, 10^7 ke liye slow.

### Optimal

Jab `b`, `m` ke kisi bhi prime power ke exponent se bada ho, to `a^b ≡ a^(b mod phi(m) + phi(m))` modulo `m`. To manzil `h` modulo `m` ke liye manzil `h-1` modulo `phi(m)` chahiye. Chain `m, phi(m), ...` karib 25 steps me 1 tak pahunchti hai. Har modulus ki ek value rakho: asli value modulus se chhoti ho to wahi, warna remainder plus modulus. Neeche se 40 manzilen banao. Phir manzil 40 se neeche chalo jab tak mark same rahe.

## Code likho

Input padho, `steadyFloor` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tower-floor-where-mark-settles-run]]

Time complexity O(q · (√m + F · C · log m)), C is the length of the phi chain, F = 40 hai aur extra space O(C) hai.

Aam galti: jode gaye `phi(m)` ko chhod dena. `a` aur `m` coprime hon to fark nahi padta, warna galat hai.

**Power tower modulo m sirf phi values ki chhoti chain par nirbhar karta hai.**
