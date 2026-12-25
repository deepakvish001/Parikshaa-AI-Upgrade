## Samasya

**Har nayi cable ke baad saare boxes me day aur night cables ke antar ka sabse chhota jod batao.**

```text
Input   Output
6 7     2 2 2 4 4 4 2
1 2
2 3
3 1
4 5
5 6
6 4
3 4
```

Akela triangle barabar nahi baant sakte: teen cables me ek box ko ek hi shift ki do cables milti hain. Do alag triangles 4 dete hain, aur ek cable se jodne par boxes 3 aur 4 odd ho jaate hain, baaki balance ho jaate hain.

## Samasya samjho

- Odd cables wale box ka antar kam se kam 1 hai.
- Sirf abhi tak ki cables maayne rakhti hain; purane faisle badle ja sakte hain.
- Bina cable wale box ka kuch nahi.

> **Note:** Jude group me odd boxes ko kaalpanik cables se jodo, ek band tour chalo jo har cable ek baar le, aur shifts baari-baari do.

## Hal tak pahuncho

### Example 1: ek diagonal wala square

4 boxes lo, ek square aur ek diagonal. Do boxes par 3 cables hain, to jawab kam se kam 2 hai. Unme se ek se kaalpanik cable ke saath tour shuru karo aur baari-baari do: har box ka antar zyada se zyada 1 rehta hai, to 2 mil jaata hai.

**Kyun ye example?** Isse dikhta hai ki odd boxes hon to sirf wahi dete hain.

### Brute force

k cables ke baad saare 2^k tareeke aazmao. 60000 cables par ye namumkin hai.

### Optimal

Odd boxes wale group me tour kaalpanik cable se shuru ho sakta hai, to odd length wale tour ki takkar usi par padti hai aur har odd box ka antar theek 1 hota hai. Jis group ke saare boxes even aur cables even hain, sab 0. Cables odd hon to day degrees ka jod cables ki ginti ke barabar chahiye, jo namumkin hai, isliye group 2 deta hai. DSU se har group ke odd boxes aur cable parity rakho aur dono totals update karo.

## Code likho

Input padho, `shiftGaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cable-shifts-after-each-laying-run]]

Time complexity O((n + m) α(n)) hai aur extra space O(n) hai.

Aam galti: even boxes aur odd cables wala group bhoolna, ya poore pad ki parity ek saath dekhna.

**Odd boxes gino, phir har odd size wale band group ke 2 jodo.**
