## Samasya

**Aisa test kaise banayein jo apne janam wala cutoff rakhe, aur usse pass marks ginein?**

```text
Input         Output
4 3 30        2
40 30 50 10
B 35
M
A 1
```

Checker banne se pehle board 35 kar diya gaya. 40, 30, 50 aur 10 mein sirf 40 aur 50 bade hain.

## Samasya samjho

- `B x` sirf board badalta hai.
- `M` abhi wale number ko naye checker mein jama deta hai.
- `A i` checker `i` ke andar wale number se strictly bade marks ginta hai.

> **Note:** purana checker kabhi nahi badalta.

## Hal tak pahuncho

### Example 1: checker ke baad board badla

Board par 2 hai aur marks 1, 2, 9 hain. `M` checker 1 banata hai. Phir `B 8` board badalta hai. `A 1` ab bhi 2 se compare karta hai, sirf 9 pass hota hai aur jawab 1 hai. Jo checker ab board padhta wo 8 se compare karta aur yahan sanyog se 1 hi deta, par mark 5 hota to alag deta.

**Kyun ye example?** isse banne ka samay aur poochne ka samay alag dikhte hain.

### Brute force

Har checker ka board number ek list mein rakho aur har sawaal par saare marks par loop chalao. Ye sahi hai; lambda ye yaad rakhne ka kaam khud kar deta hai.

### Optimal

Lambda ek object hai. Square brackets mein jo likhte ho wo uske andar ka data ban jaata hai. `[cutoff]` lambda bante waqt `cutoff` ki copy rakhta hai. `[&board]` sirf `board` tak wapas jaane ka raasta rakhta hai, isliye har baad ka badlaav dekhta hai. Number ko local variable mein copy karo, use value se capture karo aur lambda return karo. Return type `auto` hai kyunki lambda ke type ka koi naam nahi. Ginti ke liye `count_if` har mark par aapka test chalata hai aur true jawab ginta hai.

## Code likho

Input padho, `makeAboveTest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(q) hai.

Aam galti: sasta samajhkar reference se capture karna; phir saare purane checkers board ke saath badalte hain.

**Lambda ko yaad rakhna ho to value se capture karo, nazar rakhni ho to reference se.**
