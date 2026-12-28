## Samasya

**Jaani hui list ke liye wo divisor nikalo jiska variance estimate sabse kam mean squared error rakhe, uske bias aur variance ke saath.**

```text
Input               Output
2                   2.000000000 -0.500000000 0.250000000 0.500000000
2 2                 3.000000000 0.000000000 0.000000000 0.000000000
0.000 2.000
3 4
5.500 5.500 5.500
```

S barabar chance se 0 ya 2 hai, isliye uska mean 1 aur uske square ka mean 2 hai. Sabse achha divisor 2 / (1 · 1) = 2 hai.

## Samasya samjho

- List hi poori sachchai hai, isliye uske variance ka divisor `m` hai.
- Sabse achhe divisor par bias negative hai: estimate jaan boojh kar thoda chhota hai.
- Error bias ka square plus variance hai.

> **Note:** Bell curve ke liye sabse achha divisor `n + 1` hai. `n - 1` bias hata deta hai par yahan kabhi sabse achha nahi hota.

## Hal tak pahuncho

### Example 1: do dher, teen din

Values 0 aur 2, `n` = 3. S 8 mein se 2 draws mein 0 aur baaki 6 mein 8/3 hai. Uska mean 2 aur uske square ka mean 16/3 hai. Isliye c = (16/3) / 2 = 8/3, `n` se kam.

**Kyun ye example?** Do dher ki tails sabse halki hoti hain, isliye bias ko zyada nahi dena padta.

### Brute force

Saare `m^n` draws likho aur har ek ka S nikalo. Chaar values aur das din par hi ek million draws ho jaate hain.

### Optimal

u = 1 / c rakho. Error u²·E[S²] - 2uσ²·E[S] + σ⁴ hai, jo u = σ²·E[S] / E[S²] par sabse kam hai. Yahan E[S] = (n - 1)σ². μ₄ gaps ki fourth power ka mean ho to Var(S) = (n - 1)²·(μ₄ / n - σ⁴(n - 3) / (n(n - 1))), aur E[S²] = Var(S) + E[S]². List par ek chakkar se σ² aur μ₄ milte hain.

## Code likho

Input padho, `best_divisor` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: Moments ko raw powers se nikalna. Ek million ke paas ki values par fourth powers 10²⁴ paar kar jaati hain aur chhote gaps gayab ho jaate hain.

**Thoda bias maan lo jab wo usse zyada variance hata de.**
