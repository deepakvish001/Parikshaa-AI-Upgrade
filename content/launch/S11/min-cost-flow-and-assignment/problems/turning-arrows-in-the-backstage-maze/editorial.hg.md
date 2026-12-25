## Samasya

**Kuch signs sabse kam kharch me palto taaki har kamre me andar aur bahar ke arrows barabar hon.**

```text
Input   Output
4 4     9
1 2 5
3 2 2
3 4 4
1 4 7
```

Kamron 1 aur 3 se do arrows bahar hain, 2 aur 4 me do andar. 1 se ek aur 3 se ek arrow palatne se chaaron theek ho jaate hain, aur sabse sasta choice 9 ka hai.

## Samasya samjho

- Sign palatne se uske dono kamron ka farq 2 2 badalta hai, ulti disha me.
- Isliye odd passages wala kamra kabhi balanced nahi ho sakta.
- Saare farq even hon to jawab hamesha hota hai.

> **Note:** Palte gaye arrows zyada exits wale kamron se zyada entries wale kamron tak ke paths banate hain.

## Hal tak pahuncho

### Example 1: ek lamba raasta

Kamre 1 ke do extra exits aur kamre 5 ki do extra entries hain. Do seedhe passages 100 100 ke hain aur cost 1 wale chaar passages ki ek chain. Chain ek hi baar use ho sakti hai, to use 4 me palto aur ek seedha passage 100 me. Total 104.

**Kyun ye example?** Sign sirf ek baar palta ja sakta hai, isliye doosre path ko doosra raasta chahiye.

### Brute force

m signs me har ek ko rakhne ya palatne ko try karo aur kamre check karo. 400 passages par ye pahunch se bahar hai.

### Optimal

Kamre ka farq bahar minus andar maano. u se v palatne par u par 2 ghatta aur v par 2 badhta hai. Koi farq odd ho to -1 print karo. Warna source ko har positive kamre se uske aadhe farq ki capacity se jodo, har negative kamre ko sink se, aur har passage ko capacity 1 aur cost w wali edge rakho. Minimum cost maximum flow jawab hai. Reverse edges baad wale path ko pehle chuna arrow cancel karne deti hain.

## Code likho

Input padho, `cheapestFlips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:turning-arrows-in-the-backstag-run]]

Time complexity O(m² · n) in the worst case hai aur extra space O(n + m) hai.

Aam galti: ek arrow se do paths guzarne dena, ya farq ko aadha karna bhool jaana.

**Reversal wale sawaal flow ban jaate hain jahan har palti edge balance ki do units le jaati hai.**
