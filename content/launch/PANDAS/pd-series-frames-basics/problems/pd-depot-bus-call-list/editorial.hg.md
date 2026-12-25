## Samasya

**Boli gayi buses ki rows call ke order mein kaise return karein?**

```text
Input           Output
1               bus route seats
3 2             0 30 College 52
12 Station 40   1 12 Station 40
7 Market 32
30 College 52
30 12
```

Bus 30 ko bus 12 se pehle bola gaya, jabki table mein 12 upar hai, aur naye labels 0 se ginte hain.

## Samasya samjho

- Rows ka order `asked` tay karta hai, table ka order nahi.
- Result mein `bus` column wapas chahiye aur naye labels `0, 1, 2, …`.

> **Note:** ek number do baar bola ja sakta hai.

## Hal tak pahuncho

### Example 1: ulta chalne wali call

Buses 2, 4, 6 lo aur call `6 2 6`. `bus` ko index banao, to labels 2, 4, 6 hain. `loc[[6, 2, 6]]` teen rows deta hai jinke labels 6, 2, 6 hain. `reset_index` in labels ko `bus` column mein le jaata hai aur rows ko 0, 1, 2 number deta hai.

**Kyun ye example?** call order se bahar hai aur ek bus dohraati hai.

### Brute force

Har bole gaye number ke liye table scan karo aur matching row copy karo. Isme n guna k steps lagte hain.

### Optimal

DataFrame ka index uske row labels hain. `set_index("bus")` bus numbers ko labels banata hai, `loc` labels ki list leta hai aur rows bilkul usi order mein deta hai, aur `reset_index` labels ko wapas pehla column banakar 0 se naya index deta hai.

## Code likho

Input padho, `call_list` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + k) hai aur extra space O(n + k) hai.

Aam galti: `isin` se filter karna, jo table ka order rakhta hai aur row dohra nahi sakta.

**Rows dhoondhne ke liye index set karo, saadi table wapas paane ke liye reset karo.**
