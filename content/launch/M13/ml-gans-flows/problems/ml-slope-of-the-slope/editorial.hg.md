## Samasya

**Wo penalty nikalo jo judge ke input slope ki lambai 1 ke paas rakhti hai, aur har weight ke hisaab se uska exact gradient.**

```text
Input          Output
1              1.000000
1 1 1 1 tanh   4.000000
1              0.000000
-1             2.000000
0.5
1
0
2
```

Point 0 par slope 2 hai. Penalty 1 hai aur slope par khinchav 2, jisse `W` ke liye 4, `b` ke liye 0 aur `a` ke liye 2 milta hai.

## Samasya samjho

- Slope photo ke hisaab se liya jaata hai, gradients weights ke hisaab se.
- Mix number asli photo ka hai.
- Flat point ka kharch `lam / n` hai, lekin wo koi direction nahi deta.

> **Note:** Chhote kadam se check karna sasta hai: ek weight ko dono taraf 0.00001 hilao aur P ke badlaav ko apne number se milao.

## Hal tak pahuncho

### Example 1: 0 se hat kar ek unit

Softplus lo, W = 2, b = 0, a = 3, ek point p = 0 aur lam 1. Pehla slope 0.5 hai aur judge ka slope 3, isliye P = 4 aur khinchav 4 hai. `a` ka gradient 4 · 2 · 0.5 = 4 hai. `b` ka 4 · 2 · 3 · 0.25 = 6 hai. `W` ka 4 · 3 · 0.5 = 6 hai, kyonki p = 0 andar wala raasta band kar deta hai.

**Kyun ye example?** `b` ka gradient sirf doosre slope se aata hai, isliye wo chhupe raaste ko akela dikhata hai.

### Brute force

Har point aur har weight ke liye nikalo ki slope vector kaise hilta hai. 1200 points, 40 numbers aur 64 units par ye loop millions steps chalta hai.

### Optimal

Batch ke liye u, mod ke dono slopes, aur g nikalo, jo a guna pehle slope ka transposed `W` ke saath product hai. Khinchav v = 2 lam (lambai - 1) / (n lambai) guna g hai. Maan lo c, v guna `W` hai. `a` ka gradient c guna pehle slope ka sum hai. u se badlaav c guna a guna doosra slope hai: uska sum `b` ka gradient hai. `W` ke liye bahar wala raasta aur p se hokar andar wala raasta jodo.

## Code likho

Input padho, `slope_penalty` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d h) hai aur extra space O(n (d + h)) hai.

Aam galti: Pehle slope ko constant maan lena. Tab lagta hai ki `b` ka koi asar hi nahi.

**Weight slope mein jahan-jahan aata hai, har raasta dekho, mod ke andar bhi.**
