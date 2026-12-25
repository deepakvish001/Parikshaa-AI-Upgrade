## Samasya

**Aisi reports kaise dein jo board ko sirf run hote waqt dekhein?**

```text
Input     Output
7         1 9 9
add 4     used
make 5
add 9
add 6
grace 2
run 1
run 1
```

Report 1 tab banti hai jab board par sirf 4 hai. Run hote waqt board par 4, 9 aur 6 hain aur grace 2 hai, isliye limit 7 hai.

## Samasya samjho

- `low` report ka hai; delays aur grace board ke hain aur der se padhe jaate hain.
- Har `make` ko apni report chahiye, `low` barabar ho tab bhi.

> **Note:** report ko do baar chalane par `used` print hota hai, chahe usme kuch na ho.

## Hal tak pahuncho

### Example 1: pehle bana hua plan

Grace 3 set karo, `low = 1` ki report banao, phir 2 aur 5 add karo, phir grace 0 karke run karo. Ab limit 1 hai, isliye dono delays aati hain: `2 7 2`. Grace 3 yaad rakhne wali report sirf 5 deti.

**Kyun ye example?** banane aur chalane ke beech data aur grace dono badle.

### Brute force

Har report ke liye `low` aur ek `used` flag rakho aur run par list filter karo. Chalta hai, par tum haath se wahi bana rahe ho jo stream pehle se karta hai.

### Optimal

`delays.stream().filter(...)` kuch nahi padhta. List ka stream terminal step shuru hone par list se bandhta hai, isliye tab tak add hui har delay dikhti hai. Lambda local `low` ki copy rakhta hai, par `grace` field hai: lambda use har baar chalte waqt board se padhta hai. Stream ek hi baar use hota hai, isliye doosra `collect` `IllegalStateException` throw karta hai. To `report` ek line hai jo naya stream return karti hai.

## Code likho

Ek `LateBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * q) hai aur extra space O(q) hai.

Aam galti: `report` ke andar collect karke copy ka stream return karna, jisse delays bahut pehle jam jaati hain.

**Stream ek plan hai: ek hi baar chalta hai, aur us pal ki values ke saath.**
