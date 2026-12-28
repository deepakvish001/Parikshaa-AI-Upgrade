## Samasya

**Bane banaye random numbers ko aise starting weights mein badlo jinka variance rule ke hisaab se ho.**

```text
Input                                  Output
2                                      0.50000000 -1.00000000 0.25000000 0.00000000 1.50000000
xavier normal 3 5                      0.10000000 0.20000000 -0.30000000 0.50000000 -0.50000000
1.0000 -2.0000 0.5000 0.0000 3.0000    1.00000000 0.00000000 0.00000000 -0.40000000 0.60000000
0.2000 0.4000 -0.6000 1.0000 -1.0000   -1.00000000 -0.50000000 0.00000000
2.0000 0.0000 0.0000 -0.8000 1.2000    1.00000000 0.50000000 0.80000000
lecun uniform 2 3
0.0000 0.2500 0.5000
1.0000 0.7500 0.9000
```

Case 1 mein 5 inputs aur 3 outputs hain, isliye variance 2 / 8 = 0.25 hai aur har raw number aadha ho jaata hai.

## Samasya samjho

- Table mein har output ke liye ek row hai, isliye rows ki ginti `n_out` hai.
- Rules variance dete hain; numbers uske square root se scale hote hain.
- Uniform form ko kheenchne se pehle zero ke aas paas laaya jaata hai.

> **Note:** Ek output `n_in` products ka sum hai. Products ke variances jud jaate hain, isliye sum ka variance `n_in` guna `v` hota hai. `lecun` rule use 1 banata hai. `he` rule use 2 banata hai, kyunki ReLU phir aadha phenk deta hai.

## Hal tak pahuncho

### Example 1: chaar inputs

4 inputs ke saath `lecun` lo. Variance 0.25 hai. Normal raw number 1.2 ban jaata hai 0.6. Uniform form mein a = 0.75 ka root, lagbhag 0.866, isliye raw 0.75 ban jaata hai 0.5 guna 0.866 = 0.433.

**Kyun ye example?** Isme ek hi variance do alag tareekon se use hota hai.

### Brute force

Rows aur columns par do loops, ek baar mein ek number badlo. Sahi hai, bas dheema aur lamba.

### Optimal

Shape se dono sizes padho. `v` nikalo. `normal` mein poore array ko `v` ke root se multiply karo. `uniform` mein 0 se 1 ki range ko "double karo, 1 ghatao" se -1 se 1 banao aur `a` se multiply karo.

## Code likho

Input padho, `start_weights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n_out · n_in) hai aur extra space O(n_out · n_in) hai.

Aam galti: Rows aur columns ki adla-badli. Square table par kisi ko pata nahi chalta, baaki har table par volume galat ho jaata hai.

**Jitne zyada inputs, utne dheeme weights.**
