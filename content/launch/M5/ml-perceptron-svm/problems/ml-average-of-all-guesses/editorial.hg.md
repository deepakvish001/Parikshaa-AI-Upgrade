## Samasya

**Aise program ko theek karo jise saare dikhaye aamon par weights ka average lena chahiye, sirf galat andaze walon par nahi.**

```text
Input   Output
2       0.333333333 2.333333333
3 1 1   0.500000000 0.500000000
3 1
1 -1
4 1
2 1 1
1 1
1 -1
```

Teen steps mein weight 3, 2, 2 hai, isliye average 7 / 3 hai. Toota program 3 aur 2 ka average leta hai aur 2.5 deta hai.

## Samasya samjho

- Average mein har dikhaye aam ka ek term hai, sahi andaze ke baad bhi.
- Badlaav ke baad wale weights gine jaate hain, pehle wale nahi.
- Shaant pass bhi `n` terms jodta hai.

> **Note:** Jo weights lambe samay tak tikte hain, wo kai aamon par khud ko sahi saabit kar chuke hain. Average unhe zyada wazan deta hai, aur isi liye average rule naye aamon par aksar aakhri rule se behtar hota hai.

## Hal tak pahuncho

### Example 1: chaar steps

Maano 4 steps mein badlaav +5 step 1 par aata hai aur -2 step 3 par. Weights 5, 5, 3, 3 hain, average 4. Lazy: aakhri weight 3 hai; badlaavon se pehle 0 aur 2 aam the, isliye sum 0 - 4 = -4 hai, aur 3 + 4 / 4 = 4.

**Kyun ye example?** Isme beech mein aur ant mein sahi andaze hain, jahan ginti bigadti hai.

### Brute force

Har aam ke baad saare `d` weights total mein jodo. Ye sahi aur aasaan hai, par kuch na badle tab bhi har step `d` numbers likhta hai.

### Optimal

Lazy formula ko definition se milao. Jis badlaav se pehle `step` aam the, wo `T` mein se `step` terms mein nahi hai. Isliye average hai aakhri weight minus `step` guna badlaav ka sum, bhaag `T`. Iske liye `step` ko har dikhaya aam ginna chahiye. Starter mein `step += 1` line `if` ke andar hai, isliye wo galtiyan ginti hai. Use ek level bahar le aao.

## Code likho

Input padho, `average_rule` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d · passes) hai aur extra space O(d) hai.

Aam galti: Sirf ant ka bhaag theek karna. Loop ke andar ke products bhi wahi galat ginti use karte hain.

**Samay ke average mein shaant steps bhi utne hi ginte hain jitne shor wale.**
