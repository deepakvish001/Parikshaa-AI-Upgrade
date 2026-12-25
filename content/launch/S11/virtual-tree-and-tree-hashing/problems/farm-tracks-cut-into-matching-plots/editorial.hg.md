## Samasya

**Har wo plots ki ginti likho jiske liye tree ko aise hisson me kaata ja sake jo sab ek hi rooted tree hon.**

```text
Input       Output
6           4
1 2 1 4 5   1 2 3 6
```

Plot size 3 ke liye 3 size ki ek hi shaakh junction 4 par latki hai, to wahi track band hota hai. Dono plots apne gates se seedhi lines hain.

## Samasya samjho

- Plots jude hue hone chahiye, to tracks kaatna hi ek azaadi hai.
- Plot ka root uska gate hai, depot ke sabse paas wala junction.
- `k`, `n` ko divide kare, kyunki saare plots me barabar junctions hain.

> **Note:** Shaakhon ka order kabhi matter nahi karta.

## Hal tak pahuncho

### Example 1: aisi baant jisme size milte hain par shapes nahi

10 junctions aur plot size 5 lo. Ek plot me gate ke do bachche hain, har ek ka ek bachcha. Doosre me gate ke do bachche hain, jinme se ek ke paas dono pote hain. Dono me har depth par 1, 2 aur 2 junctions hain, par match nahi karte, to `k = 2` list me nahi.

**Kyun ye example?** Har depth ke junctions ginna shape pehchanne ke liye kaafi nahi.

### Brute force

Band tracks ke saare `2^(n-1)` sets try karo. Ye sirf bahut chhote trees par chalta hai.

### Optimal

Plot size `s` tay karo, `n` ka divisor. Ek track dekho jiske neeche `m` junctions hain. Ye junctions poore plots banate hain, aur track khula ho to upar wale plot ka hissa bhi. To track theek tab band hota hai jab `m`, `s` ka multiple ho, yaani katai majboori hai; wo sahi hai jab `n/s` plots banein. Phir har plot ko neeche se hash karo: junction ka code har khule child ke code ki mixed value ke sum se banta hai, to child order matter nahi karta. Saare gates ka code barabar hona chahiye. 30000 se neeche zyada se zyada 96 divisors hain, har ek ka ek pass.

## Code likho

Input padho, `plotCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:farm-tracks-cut-into-matching-run]]

Time complexity O(n · d(n)), where d(n) is the number of divisors of n hai aur extra space O(n) hai.

Aam galti: aisa hash jo children ke aane ke order par nirbhar ho, jaise bina sort kiya rolling hash.

**Jab cut majboori ho, to sirf milaana bachta hai: child order ignore karke hash karo.**
