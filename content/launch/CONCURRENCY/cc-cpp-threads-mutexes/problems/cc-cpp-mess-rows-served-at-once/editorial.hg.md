## Samasya

**`k` kaam ek saath, har ek apne thread par, kaise chalayein aur sab khatam hone par hi return karein?**

```text
Input     Output
3         7 5 3
2 3 4     threads 3 finished 3 together yes
1 5
3 1 1 1
```

Teen rows hain, isliye teen naye threads bante hain. Wo 7, 5 aur 3 rotis jodte hain, `serveAll` ke return se pehle teeno khatam hote hain, aur teeno saath kaam kar rahe the.

## Samasya samjho

- Har row ko apna thread chahiye, `main` wala thread nahi.
- "Together" ka matlab hai ki aakhri row ke start hone se pehle koi row khatam na ho.
- `join()` us thread ke khatam hone tak rukta hai.

> **Note:** `std::thread` bante hi chalne lagta hai; alag se start call nahi hoti.

## Hal tak pahuncho

### Example 1: do dheere servers

Do rows lo. Thread 0 banao: wo turant serve karna shuru karta hai. Bina ruke thread 1 banao: wo bhi shuru, yaani dono kaam par hain. Ab thread 0 ko join karo, thoda time lag sakta hai, phir thread 1 ko. Dono join ke baad hi function return karta hai aur dono totals taiyaar hote hain.

**Kyun ye example?** isse dikhta hai ki start karna aur wait karna do alag steps hain, aur unka order matter karta hai.

### Brute force

Simple loop mein `serve(i)` call karne se sum sahi aate hain, par rows ek hi thread par ek ke baad ek serve hoti hain. `k` dheeri rows mein time ek row ka `k` guna ho jaata hai.

### Optimal

Ek loop mein saare threads start karke `vector<thread>` mein rakho. Doosre loop mein `join()` se wait karo. Jo thread na join ho na detach, uske destroy hote hi poora program band ho jaata hai, aur detached thread ka wait nahi ho sakta, isliye yahan `join` hi chahiye.

## Code likho

Input padho, `serveAll` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total rotis) hai aur extra space O(k) hai.

Aam galti: pehle loop ke andar hi join karna; sum tab bhi sahi aate hain, par kisi bhi pal sirf ek thread kaam karta hai.

**Pehle sabko start karo, phir sabko join karo.**
