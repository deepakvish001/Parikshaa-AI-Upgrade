## Samasya

**Pata karo ki `m` draft andazon mein se ek kitni baar rakha jaata hai, usse kaunse tokens aate hain, aur target na badalne wala version kitna galat hai.**

```text
Input   Output
1       0.7600000 0.1950000
3 2     0.2600000 0.3000000 0.2000000
5 3 2
2 3 5
```

Pehla andaza tokens 1 aur 2 ko poora bhar deta hai. Uske baad sirf token 0 rakha ja sakta hai, aur draft use paanch mein se ek baar deta hai.

## Samasya samjho

- Andaza $q$ se aata hai aur parkha jaata hai; dono chances ka guna `min(T, q)` hai.
- Baad ke andaze tabhi gine jaate hain jab pehle ke saare refuse hue hon.
- Imaandaar jawab ke chances hamesha $p$ hain; badalta ye hai ki kitna hissa andazon se aata hai.

> **Note:** Jaldbaaz tareeka seedha lagta hai kyunki uska pehla test sahi hai. Par refuse hone par wo $p$ se chunta hai, baaki hisse se nahi, isliye ek andaze par bhi galti hoti hai, aur zyada andaze use badhate hain.

## Hal tak pahuncho

### Example 1: do tokens

p = (0.6, 0.4), q = (0.4, 0.6). Pehla andaza: 0.4 aur 0.4 rakhe gaye, token 0 ka 0.2 baaki. Doosra andaza chance 0.2 se hota hai aur token 0 ko chance 0.4 se deta hai: 0.08 aur. Kul rakha: 0.88.

**Kyun ye example?** Pehle andaze ke baad target sirf token 0 hai, isliye doosri baar token 1 ko refuse karna hi hai, chahe $p$ use chahta ho.

### Brute force

Har andaze ke baad poora target badlo. 40,000 tokens aur 200,000 andazon par ye 8 billion steps hain.

### Optimal

Baaki hisse ko bhaag mat do. Uska jod hi abhi tak koshish mein hone ka chance hai, isliye ek andaza `min(R, s q)` hatata hai, aur saari kami ek level mein jud jaati hai: `R = max(0, p - L q)`. Har step L mein R ka jod jodta hai. `p / q` se sort karne par tokens us jod se order mein nikalte hain, isliye do running sums aur ek pointer use turant de dete hain. Ant mein `min(p, L q)` hi rakha gaya hissa hai. Jaldbaaz tareeka geometric series hai.

## Code likho

Input padho, `many_tries` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(V log V + m) hai aur extra space O(V) hai.

Aam galti: Bhool jaana ki doosri koshish refusal ke baad hi hoti hai, aur level mein har baar poora 1 jod dena.

**Jo baaki hai uska peecha karo, jo nikla uska nahi; use ek hi number bata deta hai.**
