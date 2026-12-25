## Samasya

**Prime modulo me zyada se zyada 18 guna wale rounds me se kisi ek par aane wale beds gino.**

```text
Input   Output
13 2    6
3 1
5 2
```

13 ke modulo me pehla round 1, 3, 9 hai aur doosra 2, 10, 11, 3, to milakar 6 beds hain.

## Samasya samjho

- Har nurse `b, b·a, b·a²` aise modulo `p` me chalti hai.
- Rounds thode, poore ya bilkul nahi overlap kar sakte.
- Bed ek hi baar gina jaata hai, chahe kitni bhi nurses pahunchein.

> **Note:** Ek round me lagbhag 10^9 beds ho sakte hain, to use chal kar koi nahi gin sakta.

## Hal tak pahuncho

### Example 1: modulus 7 par do rounds

p = 7 aur primitive root 3 lo. Step 2 ka order 3 hai, to d = 6 / 3 = 2. 1 se shuru karne par even exponents milte hain: beds 1, 2, 4. Step 6 ka order 2 hai, to d = 3; 3 se shuru, jo 3^1 hai, modulo 3 me 1 wale exponents deta hai: beds 3 aur 4. Dono classes modulo 6 me exponent 4 par milti hain, to ginti 3 + 2 - 1 = 4.

**Kyun ye example?** Isse dikhta hai ki do rounds do residue classes ban jaate hain jo mil bhi sakti hain aur nahi bhi.

### Brute force

Har round ko tab tak chalo jab tak wo start par na aaye. p 10^9 ke paas aur 18 nurses par ye lagbhag 10^10 steps hain.

### Optimal

Saare nonzero residues ek primitive root g ki powers hain, aur a se guna karna exponent me log a jodna hai. log a ke multiples modulo p - 1 me d = (p-1)/ord(a) ke multiples hi hote hain. To ek round class y = r modulo d hai, jahan r, log b ko d ke modulo me lene se milta hai. r ke liye b ko ord(a) power do: wo (g^ord)^r ke barabar hai, yaani d elements wale group me discrete log, jo baby step giant step se hota hai. Zyada se zyada 18 classes ka union inclusion-exclusion se gino. Classes ka intersection lcm ke modulo ek class hai ya kuch nahi, aur lcm hamesha p - 1 ko divide karta hai, to us class me (p-1)/lcm exponents hain. Khali branch aage nahi badhti.

## Code likho

Input padho, `bedsVisited` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-hospital-beds-visited-by-run]]

Time complexity O(m · sqrt(p) + 2^m · log p) hai aur extra space O(sqrt(p)) hai.

Aam galti: ye bhool jaana ki moduli me common factor ho to do classes shayad mile hi nahi.

**Exponents me guna wala raasta bas ek arithmetic progression hai.**
