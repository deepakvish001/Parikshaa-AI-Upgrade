## Samasya

**Beech mein ruk sakne wale checks ko aise lagao ki average time sabse kam ho, aur har team apna kram rakhe.**

```text
Input           Output
1               5.800000 10000.000000
2
2 0
4 1
0.1000 0.5000
0.5000 0.8000
1 0
2
0.2000
0.9000
```

Team 1 ke do checks saath ke hain: ek block bankar wo 4.9 ms mein 0.55 messages rokte hain, 2 ms mein 0.2 se behtar.

## Samasya samjho

- Check ka kharch sirf un messages par hai jinhe pehle ke sab checks ne jaane diya.
- Paar hone wale hamle kram par nahi tikte.
- `tight` sirf beech mein doosron ko mana karta hai, aur kuch nahi.

> **Note:** Do padosiyon mein "1 pehle" sasta hai jab $s_1 / c_1$, $s_2 / c_2$ se bada ho: dono time ka farq $s_1 c_2 - s_2 c_1$ hai, guna jitne abhi chal rahe hain.

## Hal tak pahuncho

### Example 1: ek khuli team aur ek check

Team mein (cost 5, stop 0.1) aur phir (1, 0.6) hai; doosra check (2, 0.2) hai. Ratio 0.02, 0.6 aur 0.1 hain. Doosra pehle se behtar hai, isliye jodo: cost 5 + 0.9 · 1 = 5.9, stop 0.64, ratio 0.108. Block pehle jaata hai: 5.9 + 0.36 · 2 = 6.62. Ulta karne par 2 + 0.8 · 5.9 = 6.72 lagta.

**Kyun ye example?** Team ke sirf pehle check ka 0.02 dekhte to doosra check aage chala jaata.

### Brute force

Teams ko milane ka har tareeka aazmao. 20 checks ki do teams ke hi 100 billion se zyada kram hain.

### Optimal

Team par chalo aur blocks ka stack rakho. Jab tak naye block ka ratio pichhle block ke barabar ya zyada ho, dono ko jodo; tight team mein hamesha jodo. Tab team ke andar ratio ghatte hain, isliye sab blocks ko ratio se sort karne par har team ka kram bana rehta hai aur upar wale badlaav se yahi sabse behtar hai. Har check zyada se zyada ek baar judta hai.

## Code likho

Input padho, `cheapest_round` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Block mein poori cost jod dena. Doosra check tabhi chalta hai jab pehle ne message jaane diya.

**Jinhe kabhi alag nahi karna, wo ek hi check gine jaate hain.**
