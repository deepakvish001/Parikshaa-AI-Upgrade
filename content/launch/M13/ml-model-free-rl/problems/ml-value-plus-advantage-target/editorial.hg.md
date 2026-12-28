## Samasya

**Turns ke batch ke liye dono networks se targets banao, aur mean Huber loss, targets aur network ke output par gradient return karo.**

```text
Input                              Output
1                                  1.312500
2 2                                2.500000 -0.250000 -0.125000 0.125000
0.5 1                              -1.000000 0.500000 -0.250000 0.250000
1 2 0 1 1 0 1 0 0 3 1 2 1 -1 1 1
0 1 5 1 1 1 -1 1 0 0 0 0 0 0 0 0
```

Doosre turn mein farq 3 hai, limit 1 se zyada, isliye slope 3 nahi 1 hai; `B` 2 hai to uska aadha gradient mein jaata hai.

## Samasya samjho

- Mean mein sirf wo jaanwar hain jo chal sakte hain.
- Ghadi ka time khatam hone se board bekaar nahi ho jaata.
- Target ko gradient nahi milta, chahe wo network se aaya ho.

> **Note:** Ek turn ke advantages ke gradients ka jod hamesha 0 hota hai, kyunki saare advantages mein ek hi number jodne se koi score nahi badalta. Ye jaldi check karne ka tareeka hai.

## Hal tak pahuncho

### Example 1: ek agla board

Khule jaanwar 0 aur 2 ke online advantages 1 aur 5 hain, blocked jaanwar 1 ka 9. Choice 2 hai. Target network mein $v = 2$ aur advantages 3, 8, 1 hain: khule jaanwaron ka mean 2 hai, isliye value 2 + 1 - 2 = 1. $r = 4$ aur $\gamma = 0.5$ ke saath target 4.5 hai.

**Kyun ye example?** Blocked jaanwar ka number dono networks mein sabse bada hai, isliye har bhoola hua mask alag jawab deta hai.

### Brute force

Turn by turn aur number by number chalo. Yahan ye kaafi tez hai, par asli batch arrays par chalta hai.

### Optimal

Ek helper output aur mask se scores banata hai aur kam se kam 1 se bhaag deta hai. Blocked ko minus infinity karke online scores se chuno, wahan ka target score lo, aur use sirf flag 1 par hatao. Slope $d$ hai, $\pm\kappa$ par kaat kar, `B` se bhaag. Wo $v$ ko seedha milta hai, `act` ko plus 1 ke saath, aur har khule jaanwar ko minus ek bata unki ginti ke saath.

## Code likho

Input padho, `learning_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B A) hai aur extra space O(B A) hai.

Aam galti: Khatam game par minus infinity ya khaali mean ko 0 se guna karna. Usse `nan` banta hai, aur ek `nan` poore batch ka loss kharab kar deta hai.

**Pehle mask lagao, ek network se chuno, doosre se keemat poocho.**
