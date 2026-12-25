## Samasya

**Wo sabse kam windows batao jinme saare servers restart hon aur har window total limit aur har cluster ki limit maane.**

```text
Input   Output
3 4     3
5 3
4 1
2 0
```

11 servers, har window me 4, to kam se kam 3 windows, aur pehla cluster bhi 3 majboor karta hai. 3 windows wala plan hai.

## Samasya samjho

- Ek cluster ke `s - h` servers ek saath band ho sakte hain.
- Har server ek baar restart hota hai.
- Kisi cluster me `s = h` ho to jawab `-1`.

> **Note:** Dono limits apne aap ek lower bound deti hain.

## Hal tak pahuncho

### Example 1: do cluster

k = 3, clusters (4 servers, 1 kho sakta) aur (2 servers, 2 kho sakta): total bound 2 hai, pehle cluster ko 4 chahiye. To jawab 4.

**Kyun ye example?** Chhoti cluster limit total se zyada bhaari padti hai.

### Brute force

Bache servers ke har state par har mumkin window aazmao. Ye sirf bahut chhote input par chalta hai.

### Optimal

`T` ko `ceil(total / k)` aur har `ceil(s / (s - h))` me sabse bada lo. `T` se kam windows namumkin hain. `T` paane ke liye servers ko cluster-dar-cluster likho aur windows 1, 2, ..., T, 1, 2, ... me baari se baanto. Ek window ko zyada se zyada `ceil(total / T)` milte hain, jo `k` se zyada nahi. Cluster ke servers list me lagataar hain, to ek window ko uske zyada se zyada `ceil(s / T)` milte hain, jo `s - h` se zyada nahi. To `T` chalta hai.

## Code likho

Input padho, `restartWindows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:restart-windows-that-keep-clus-run]]

Time complexity O(c) hai aur extra space O(1) hai.

Aam galti: Total ko 32-bit number me rakhna.

**Jab saare lower bounds ek saath poore ho sakte hain, to jawab unka maximum hai.**
