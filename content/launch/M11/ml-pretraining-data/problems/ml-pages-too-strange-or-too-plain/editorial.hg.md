## Samasya

**Har page ko is se naapo ki chhota word model kitna chaunkta hai, aur sorted scores ki do jagahon ke beech wale pages hi rakho.**

```text
Input       Output
1           1.697749375 3.299831646 7.000000000 1.494209151
3 1 34 66   2 0 1
1 4
4 0 1 0 1
2 0 1
2 1 1
2 2 2
4 0 1 0 1
```

Trusted page 0 1 0 1 hai, isliye 0 ke baad 1 do baar aata hai. Page 3 mein wahi pairs hain aur wo sabse seedha hai, page 2 mein sirf andekha word hai aur wo sabse ajeeb hai; dono kat jaate hain.

## Samasya samjho

- `f(a)` baad mein aane walon ki ginti hai, isliye `a` ke baad ke chance ka sum 1 hota hai.
- Bada `alpha` akele word ke chance par zyada bharosa karta hai.
- `low` aur `high` sorted list ki jagah hain, perplexity nahi.

> **Note:** Logarithm ka mean lambe aur chhote pages ko barabari par laata hai.

## Hal tak pahuncho

### Example 1: do chhote pages

Ek page ke chance 0.5 aur 0.5 hain, doosre ke 0.5 aur 0.02. Products: 0.25 aur 0.01. Perplexities: 1 / sqrt(0.25) = 2 aur 1 / sqrt(0.01) = 10. Ek ajeeb word ne doosre page ko paanch guna ajeeb bana diya.

**Kyun ye example?** Isse dikhta hai ki ek hi kam chance wala word poore page ko hila sakta hai.

### Brute force

Dictionary aur words par loop kaam karte hain, par 150,000 words mein se har ek par Python ka ek step lagta hai.

### Optimal

Pairs `a * V + b` ko ek baar gino, padosi har page ke andar se lekar, aur ginti ko table ka aakaar do. Rows ka sum hi baad mein aane walon ki ginti hai. Phir ek page matlab do index arrays se ek lookup, logs ka ek mean, ek exponential.

## Code likho

Input padho, `keep_middle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total + V^2 + M log M) hai aur extra space O(total + V^2) hai.

Aam galti: Trusted pages ko pehle jod dena aur phir padosi ginna. Ek page ka ant aur agle ki shuruaat kabhi padosi nahi the.

**Perplexity chaunkne ka naap hai, aur kaam ka text na poora chaunkata hai na bilkul nahi.**
