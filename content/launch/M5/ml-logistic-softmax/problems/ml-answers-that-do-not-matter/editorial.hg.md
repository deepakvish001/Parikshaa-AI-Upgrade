## Samasya

**Us program ko theek karo jo penalty ke saath logistic loss aur uske slopes nikaalta hai, taaki har student ka chance sirf usi ke result se mile.**

```text
Input                Output
1                    0.684483795 0.193773360
3 2 0.10             0.497725245 0.223154808
0.000 1.000 -1.000
1.000 0.000 1
2.000 1.000 0
0.000 2.000 0
```

Teeno students ke misses -0.268941, 0.731059 aur 0.119203 hain. Clues se guna karke, mean lekar aur penalty jodkar 0.497725 aur 0.223155 milte hain.

## Samasya samjho

- Student ka miss uska chance minus uska apna result hai.
- Base ko misses ka seedha mean milta hai aur koi penalty nahi.
- `y` column ban kar aata hai, scores flat array hain.

> **Note:** Base ka slope kismat se sahi tha. Saare n · n farqon ka mean, mean chance minus mean result hai, aur n asli misses ka mean bhi wahi hai.

## Hal tak pahuncho

### Example 1: do students

Chances 0.9 aur 0.2 hain, results 1 aur 0. Asli misses -0.1 aur 0.2 hain. Toota program chaar numbers banata hai: 0.9 - 1, 0.2 - 1, 0.9 - 0 aur 0.2 - 0. Unka mean 0.05 hai, wahi jo -0.1 aur 0.2 ka mean hai. Par ab har clue mean result 0.5 se milta hai, student ke apne result se nahi.

**Kyun ye example?** Isse dikhta hai ki ek number kyun bach jaata hai aur results badalne se kuch kyun nahi badalta.

### Brute force

Ek ek student ko seedhe numbers se lene par shapes mil hi nahi sakte. Isme n · d steps lagte hain, limits par 80,000, aur ye fast version ko test karne ka achha tareeka hai.

### Optimal

Scores `b + X @ w` ka shape `(n,)` hai, aur `y` ka shape `(n, 1)`. NumPy dono ko khinch kar `(n, n)` shape ka table bana deta hai. Scores ko turant column banao: phir chances, misses aur product `y * z` bhi columns hain, aur loss usi jagah theek ho jaata hai. Slopes hain transposed clues guna misses, bhaag $n$, aur `lam * w`.

## Code likho

Input padho, `loss_and_pull` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d) hai aur extra space O(n) hai.

Aam galti: Sirf misses wali line theek karna. Loss ka product `y * z` bhi wahi table banata hai, aur mean use achhe se chhupa deta hai.

**Labels badalne se farq na pade to formulas se pehle shapes dekho.**
