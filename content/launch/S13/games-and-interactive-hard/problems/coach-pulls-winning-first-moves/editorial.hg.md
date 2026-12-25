## Samasya

**Wo pehli chaalein gino jo jeetti hain, jab ek chaal ek train se bagal bagal ke 3 ya 4 coaches nikaalti hai.**

```text
Input   Output
3       3
5 7 4
```

Trains 5, 7 aur 4 ke Grundy numbers 1, 2 aur 1 hain, xor 2 hai. Jeetne wali chaal ke baad xor 0 bachna chahiye, to 7 wali train ko aise do hisson me todna hai jinka xor 0 ho. Ye 2 + 2, 1 + 2 aur 2 + 1 par hota hai.

## Samasya samjho

- Ek train do trains ban sakti hai, aur wo dono alag games hain.
- Coaches ki jagah tay hai, to `1 + 2` aur `2 + 1` do alag chaalein hain.
- Ginti 32 bits se bahar ja sakti hai.

> **Note:** `n_i` 10^12 tak jaata hai, to saari lengths ki table nahi ban sakti.

## Hal tak pahuncho

### Example 1: 8 coaches ki ek train

Pehle bachche ko barabar number wale do hisse chhodne hain. 3 nikaalne par 5 coaches bachte hain: 0+5, 1+4, 2+3 aur unke mirror, sabka xor 1 hai. 4 nikaalne par 4 coaches bachte hain: 0+4 aur 1+3 ka xor 1 hai, par 2+2 ka xor 0 hai. To 1 jeetne wali chaal hai.

**Kyun ye example?** Isse dikhta hai ki sirf dono hisson ka xor matter karta hai.

### Brute force

Har length ka Grundy number uske saare splits se nikaalo, phir saari jagah try karo. Ye sabse lambi train me quadratic hai, 10^12 ke liye bekaar.

### Optimal

Pehle kuch sau Grundy numbers print karo. Length 213 se wo period 36 ke saath repeat hote hain. Ye andaaza nahi, proof hai: agar repeat S se 2S + P + 4 tak sahi hai, to usse lambi har train ka ek hissa itna lamba hai ki use P se chhota kar sakte hain, to repeat hamesha chalega. n ki train aur cut L ke liye m = n − L lo. Humein un a ki ginti chahiye jinke liye g(a) xor g(m − a) baaki trains ke xor ke barabar ho. Sabse chhote 213 a seedha dekho aur double karo, kyunki right kinaara mirror hai. Beech me dono numbers sirf a modulo 36 par depend karte hain, to 36 remainders me se har ek ko ek baar test karo aur wo jitni baar aata hai usse multiply karo.

## Code likho

Input padho, `winningPulls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coach-pulls-winning-first-move-run]]

Time complexity O(T^2 + k · (S + P)), T = 500, S = 213, P = 36 hai aur extra space O(T) hai.

Aam galti: pattern par jaldi bharosa karna. Length 120 ke aas paas lagbhag sab repeat hota hai, par exceptions 212 tak aate hain.

**Period program se dhoondho, bound se prove karo, phir remainder se gino.**
