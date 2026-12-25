## Samasya

**Naye temperatures aise chuno ki badalne ka kharcha aur toote rules ka payment milakar sabse kam ho.**

```text
Input      Output
3 3        34
20 5 4
10 3 6
14 2 9
1 2 4 7
1 3 1 3
2 3 -9 6
```

Kuch na badlo to rules ka kharcha 42 + 15 + 30 = 87 hai. Bath 1 ko 6 neeche aur bath 3 ko 5 upar karna 24 + 10 = 34 ka hai aur sab theek kar deta hai.

## Samasya samjho

- Har rule do baths ke fark ke baare me hai.
- Toota rule `c` se upar ki har degree ke `p` leta hai, ek fixed payment nahi.
- Naye temperatures purane range se bahar ja sakte hain.

> **Note:** Best cost kuch na badalne wale payment se kabhi zyada nahi hoti.

## Hal tak pahuncho

### Example 1: do baths aur ek rule

Bath 1 par 5 degree, bath 2 par 9, aur rule `x_1 - x_2 ≤ -5` maangta hai, `p = 8`. Wo 1 degree se toota hai. Bath 1 ko thanda karna 2 ka hai, bath 2 ko garam karna 4 ka. Best cost 2 hai. Flow me ek unit 1 kamata hai, aur bath 1 ki edge 2 units jaane deti hai.

**Kyun ye example?** Capacities prices hain aur edges ki values degrees. Dual dono ke role badal deta hai.

### Brute force

Saare baths ke saare temperatures try karo. 60 baths aur ek million degrees me ye namumkin hai.

### Optimal

`y_i = x_i - a_i` lo aur `y_0 = 0`. Cost ke saare hisse `w · max(0, y_i - y_j - k)` jaise hain. Ye `f · (y_i - y_j - k)` ki sabse badi value hai, jahan `0 ≤ f ≤ w`. Saare `y` par sabse chhota jod tabhi finite hai jab har node par `f` balanced ho. To jawab sabse badi value wali circulation hai, jahan `i` se `j` ki edge ki capacity `w` aur value `-k` hai. Positive value wali saari edges bharo, phir potentials ke saath shortest paths se balance theek karo.

## Code likho

Input padho, `cheapestSetting` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:warm-baths-with-paid-rules-run]]

Time complexity O(paths · (n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: ek baar me ek hi bath hilana. Jin do baths ke beech strong rule hai unhe saath hilna padta hai.

**Numbers ke fark par lagi cost flow ban jaati hai, aur prices capacities ban jaate hain.**
