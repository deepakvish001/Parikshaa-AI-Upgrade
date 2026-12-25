## Samasya

**Batao ki side a se shuru karke N ladoo me kitni poori square layers aati hain aur kitne ladoo bachte hain.**

```text
Input   Output
4       4 5
35 1    3 10
60 3    1 1
10 3    6 9
100 1
```

Pehle case me layers ko 1, 4, 9 aur 16 ladoo chahiye, kul 30. Agli layer ko 25 chahiye, par sirf 5 bache hain.

## Samasya samjho

- Pehli layer `a * a` ki hai, 1 ki nahi. Har agli side 1 badi hai.
- Layer tabhi ginti hai jab poori ho.
- Agar `a * a` hi N se bada ho, to jawab 0 layers aur N ladoo bache.

> **Note:** N 10^15 tak ho sakta hai, to saari values 64-bit honi chahiye.

## Hal tak pahuncho

### Example 1: side 2 se shuru hone wala pyramid

N = 40 aur a = 2 lo. 4 wali layer ke baad 36 bache, 9 wali ke baad 27, 16 wali ke baad 11. Agli ko 25 chahiye, to ruk gaye. Jawab 3 layers aur 11 bache.

**Kyun ye example?** Shuruaat 1 se nahi hai, to formula me se upar ki gayab layers ghatani padti hain.

### Brute force

Ek-ek layer jodte jao jab tak wo aa jaye. Ek case me karib 140000 layers lag sakti hain, aur 10^4 cases me ye ek billion se zyada steps ban jaate hain.

### Optimal

S(x) pehle x squares ka sum hai, S(x) = x(x+1)(2x+1)/6. Side a se side a+m-1 tak ki layers me S(a-1+m) - S(a-1) ladoo lagte hain, kyunki a se neeche wale squares hata dete hain. Har nayi layer positive hai, to kharcha m ke saath sirf badhta hai. Yaani fit hone wale m pehle aate hain aur fit na hone wale baad me. Binary search karib 18 steps me aakhri fit hone wala m nikal leta hai.

## Code likho

Input padho, `ladooLayers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-ladoo-square-layers-from-run]]

Time complexity O(t log N) hai aur extra space O(1) hai.

Aam galti: S(a-1) ki jagah S(a) ghatana, jisse upar wali layer hi gayab ho jaati hai. Ya perfect fit allowed hone par `<` lagana.

**Squares ki lagataar line ek prefix sum minus doosra hai, aur badhte kharche par binary search chalti hai.**
