## Samasya

**Haan ya na wala rule train karo jo sirf galat andaze ke baad badle, aur batao ki har pass mein kitni galtiyan hui.**

```text
Input    Output
2        2 2 1 0
3 2 5    1 4 -3
2 1 1    2 2
1 3 -1   0 0
3 0 1
2 1 2
1 1
1 -1
```

Pehle teen passes mein 2, 2 aur 1 galti hai; chauthe mein koi nahi, isliye bias 1 aur weights 4 aur -3 bache rehte hain.

## Samasya samjho

- Score 0 bhi galti hai, isliye pehla beej rule ko hamesha badalta hai.
- Badlaav turant kaam aata hai, theek agle beej ke liye.
- List ke ant mein 0 tabhi aata hai jab saaf pass waqt par mil gaya ho.

> **Note:** Agar koi line dono labels ko alag kar sakti hai, to saaf pass ant mein zaroor aata hai. Agar koi line aisa nahi kar sakti, to galtiyan kabhi nahi rukti, aur loop sirf `passes` ki limit se khatam hota hai.

## Hal tak pahuncho

### Example 1: do beej aur ek number

Beej 2 (label 1) aur 1 (label -1). Beej 2 ka score 0: weight 2, bias 1. Beej 1 ka score 3 hai par label -1 hai: weight 1, bias 0. Agle pass mein beej 2 ka score 2 hai aur sahi hai, beej 1 ka score 1 hai aur phir galat hai.

**Kyun ye example?** Isse dikhta hai ki ek beej theek karne se doosra galat reh sakta hai, isliye ek pass kam hi kaafi hota hai.

### Brute force

Steps ko plain lists se chalao. Har beej par `d` multiplication lagte hain, jo yahan chalta hai par plain Python mein dheema hai.

### Optimal

Dono tarah ki galti ke liye ek hi jaanch kaafi hai: `y` guna score 0 ya kam ho. `y` guna row jodne se is row ka ye product `x` ki squared length plus 1 se badhta hai, isliye har badlaav sahi disha mein dhakelta hai. `d` numbers ka sum NumPy karta hai. Rows par chalna loop hi rahega, kyunki har score theek pehle ke badlaav par tika ho sakta hai.

## Code likho

Input padho, `learn_from_mistakes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d · passes) hai aur extra space O(d) hai.

Aam galti: Poore pass ko purane weights se score karna. Wo training ka doosra tareeka hai aur alag weights deta hai.

**Galti nahi to badlaav nahi; galti rule ko ek row jitna hilaati hai.**
