## Samasya

**Depot se poore round me likhi ja sakne wali alag `D`/`U` strings gino.**

```text
Input       Output
6           3
1 1 2 3 1
```

Depot par 3 shaakhayein hain aur unme do ek jaisi hain, to 3!/2! = 3 orders hain. Kisi aur junction par koi chunaav nahi.

## Samasya samjho

- Tractor ka chunaav sirf har junction par shaakhon ka order hai.
- Do order same string likh sakte hain, aur tab wo ek hi notebook hai.
- Jawab modulo `1000000007` print hota hai.

> **Note:** Notebook me junction numbers kabhi nahi aate, to sirf shapes matter karti hain.

## Hal tak pahuncho

### Example 1: chunaav ke do levels

Depot par do shaakhayein hain, aur har ek ek track hai jo aise junction tak jaata hai jahan do aur band-end tracks hain. Har shaakh ke andar wo dono tracks ek jaise hain, to 1 order. Dono shaakhayein bhi ek jaisi hain. Jawab 1 hai. Chaar me se ek ke neeche ek track jodo aur count badh jaata hai.

**Kyun ye example?** Barabar shaakhayein tree me gehrai par ho sakti hain aur phir bhi upar poori shaakhon ko barabar bana deti hain.

### Brute force

Har jagah har order try karo aur strings set me jama karo. 12 shaakhon wale junction par hi karib aadha billion orders hain.

### Optimal

Ek shaakh `D` likhti hai, phir apni shaakhon ki strings kisi order me, phir `U`. Alag shape wali do shaakhayein kabhi same string nahi likhtin, aur same shape wali ka set same hota hai. To `c` shaakhon wale junction par shapes ke alag arrangements `c! / (m1! · m2! · ...)` hain, jahan `m` equal shapes ki ginti hai, aur shaakhon ke andar ke chunaav alag se multiply hote hain. Shapes milaane ke liye aakhri junction se pehle tak chalo: children ke shape numbers sort karo aur list ko map me dhoondho, nayi list ko naya number do. Sorted list par chalte hue `i / run` multiply karo, inverses pehle se nikaal kar.

## Code likho

Input padho, `countRecords` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tractor-round-notebooks-counte-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: same size aur height wali shaakhon ko barabar maan lena. Wo phir bhi alag bani ho sakti hain.

**Barabar shapes ko barabar number do, to orders ginna multiset ke permutations ginna ban jaata hai.**
