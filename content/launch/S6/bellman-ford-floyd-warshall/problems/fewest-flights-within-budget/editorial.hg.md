## Samasya

**Sabse kam flights ki ginti nikaalo, zyada se zyada k, jisme 1 se n ka koi route budget me rahe.**

```text
Input     Output
4 4 8 3   3
1 2 4
2 4 5
1 3 6
3 2 -3
```

Ek flight me airport 4 tak pahunch nahi. Do flights me fare 9 hai. Teen me 8 hai, to jawab 3.

## Samasya samjho

- Fares negative ho sakte hain, isliye lamba route chhote se sasta ho sakta hai.
- Airports aur flights repeat ho sakti hain, to paying loop kai baar use ho sakta hai.
- Budget khud bhi negative ho sakta hai.

> **Note:** Humein sabse sasta route nahi chahiye. Humein flights ki wo pehli ginti chahiye jo kaafi sasti ho.

## Hal tak pahuncho

### Example 1: ek aur flight lene ka faayda

3 airports lo: 1 se 3 ka fare 10, 1 se 2 ka 2, aur 2 se 3 ka 2, budget 5. Ek flight me 10 lagta hai, jo zyada hai. Do flights me 4, to jawab 2.

**Kyun ye example?** Sabse chhota route budget se bahar hai aur lamba wala andar.

### Brute force

Pehle ek flight wale saare routes try karo, phir do wale, aur aage. Har airport se kai flights hon to routes har step par guna hote hain, isliye ye door tak nahi ja sakta.

### Optimal

Har airport ka sabse sasta fare rakho jo j - 1 tak flights me banta hai. Round j ke liye us list ki copy banao, phir har flight u se v ke liye copy me v ko old[u] + w offer karo. Ab copy me j tak flights wale best fares hain. Har round ke baad airport n ko budget se milaao aur pehli baar fit hone par j lauta do. Zyada se zyada k rounds, har ek me m flights, kareeb das lakh steps.

## Code likho

Input padho, `fewestFlights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-flights-within-budget-run]]

Time complexity O(k · m) hai aur extra space O(n + m) hai.

Aam galti: ek hi list ko wahin update karna. Round me pehle likha gaya fare usi round me phir use ho jaata hai, aur do flights ek gin li jaati hain.

**Har Bellman-Ford round theek ek flight aur jodta hai, bas pichhle round se padhte raho.**
