## Samasya

**Jab alag balls state ke alag hisse badalti hain, to match ball dar ball kaise chalayein?**

```text
Input      Output
2 9        over 1: 9/1, 1 on strike
run 1      10/1 in 1.1, 3 on strike
noball 0
wide 0
out
run 2
out
run 0
run 4
run 1
```

Run ends badalta hai, no ball free hit lagata hai, wide use bachaye rakhti hai, aur pehla `out` sirf use kharch karta hai. Doosra `out` ginta hai.

## Samasya samjho

- Sirf `run` aur `out` legal balls hain.
- Free hit agli legal ball tak rehta hai.
- Ends liye gaye odd runs par badalte hain, penalty run par nahi.

> **Note:** aakhri wicket innings turant band karta hai, koi over summary nahi.

## Hal tak pahuncho

### Example 1: ek run wali wide

Batters 1 aur 2 andar hain, 1 strike par. `wide 1` 2 runs jodti hai aur, kyunki liya gaya run 1 hai, batter 2 strike par aata hai. `noball 2` 3 jodta hai aur ends waise hi. `out` free hit hai, to bas ek legal ball ginti hai aur kuch nahi hota. Score line hai `5/0 in 0.1, 2 on strike`.

**Kyun ye example?** isse liye gaye runs aur jode gaye runs alag dikhte hain.

### Brute force

Ball ka naam padho aur `if` aur `else` ki lambi chain mein sab update karo. Speed wahi hai, par free hit, ball count aur swap kai branches mein dohraye jaate hain, aur ek branch bhool jaana aasaan hai.

### Optimal

Score, wickets, legal balls, dono batter numbers aur free hit ka `bool` rakho. Ball ko visit karo: har overload apna hissa badalta hai aur ek `enum class` value lautaata hai ki ball legal thi ya nahi. Phir ek hi jagah legal ball gino; chhathi ke baad ends badlo aur summary `optional` tuple mein lautaao, jise caller structured binding se kholta hai.

## Code likho

Ek `Scoreboard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: wide par free hit hata dena, jisse agla `out` galat tareeke se wicket le leta hai.

**Jo alag hai wo overloads mein, jo common hai wo visit ke baad.**
