## Samasya

**Wo highways batao jinke band hone se city 1 se city n ka sabse sasta toll badh jaata hai.**

```text
Input   Output
5 6     1
1 2 2   6
2 4 3
1 3 1
3 4 4
2 3 5
4 5 2
```

7 wale do sabse saste routes hain, aur unme sirf highway 6 common hai. To sirf usi ke band hone se farq padta hai.

## Samasya samjho

- Ek baar me ek hi highway band hota hai.
- Jo highway kisi sabse saste route par nahi, usse kabhi farq nahi padta.
- City n pehle se pahunch ke bahar ho to sirf `0` print hota hai.

> **Note:** Band hona tabhi matter karta hai jab highway har sabse saste route par ho.

## Hal tak pahuncho

### Example 1: do highways ke saath ek shortcut

Highways 1-2 ka 1, 2-3 ka 1, 1-3 ka 2 aur 3-4 ka 5 lo, ant city 4. Sabse kam toll 7 hai, city 2 se jao ya na jao. Hisse hain 0 se 1, 1 se 2 aur 0 se 2, jo ek doosre par aate hain, aur 2 se 7 jo akela hai. Sirf highway 4 aata hai.

**Kyun ye example?** City 2 tak highway 1 hi sabse sasta raasta hai, par trucks city 2 ko chhod sakte hain.

### Brute force

Har highway band karke dobara search karo. 40000 highways par 40000 searches lagti hain.

### Optimal

D sabse kam toll hai. 1 aur n se Dijkstra chalao. u se v wala highway sabse saste route par tab hai jab d1[u] + w + dn[v] = D ho, aur tab wo d1[u] se d1[u] + w tak ke toll dhakta hai. Har sabse sasta route 0 se D tak bina gap chalta hai. To highway tabhi zaroori hai jab uske hisse ko koi aur na dhake. Start se sort karo, ab tak ka sabse bada end rakho, aur agla start dekho.

## Code likho

Input padho, `criticalHighways` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:highways-whose-closure-raises-run]]

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: cheapest route ka har highway likh dena, ya sirf uske dono siron wali cities check karna.

**Edge har shortest path par tab hai jab uski distance range ko koi aur na dhake.**
