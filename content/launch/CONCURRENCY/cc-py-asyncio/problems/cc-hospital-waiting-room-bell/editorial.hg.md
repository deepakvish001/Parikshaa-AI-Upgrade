## Samasya

**Patient bulawe ya ghanti tak, jo pehle ho, kaise soye, aur baad mein safai kare?**

```text
Input       Output
3 2 3       2:seen
1 1 2       1:home 3:seen
1 1 2       -
2 2 1 1 3   forgotten 0
1 1 1       waiting 0
```

Patient 2 pehle pal mein jaata hai. Doosre mein ward ki ghanti patient 1 ko ghar bhejti hai jabki ward 2 ka patient 3 pukara jaata hai. Baad mein patient 1 ko pukarne se kuch nahi badalta.

## Samasya samjho

- `Event` ek baar set ho to set rehta hai, isliye baad mein `is_set()` se pooch sakte ho.
- Bhoola hua waiter wo `wait()` hai jo gaye hue patient ke liye abhi bhi so raha hai.

> **Note:** yahan koi ghadi nahi; doosra event timeout ka kaam karta hai.

## Hal tak pahuncho

### Example 1: tie

Ek patient wait kar raha hai. Ek hi pal mein ghanti bajti hai aur naam pukara jaata hai. Dono waiting tasks saath khatam hote hain. Haare hue ka set khaali hai, aur `called.is_set()` true hai, to jawab seen hai.

**Kyun ye example?** kaunsa task pehle khatam hua isse faisla lena andaza hota; event sach batata hai.

### Brute force

`await asyncio.sleep(0)` wale loop mein `called.is_set()` aur `bell.is_set()` check karo. Jawab sahi aate hain, par har wait karta patient loop ke har turn par jaagta hai aur processor busy rakhta hai.

### Optimal

`called.wait()` aur `bell.wait()` ko do tasks mein lapeto aur `asyncio.wait` ko `FIRST_COMPLETED` ke saath do. Patient tab tak sota hai jab tak ek khatam na ho. Doosre task ko cancel karke await karo, taaki wo apna event chhod de. Aakhir mein `called.is_set()` return karo: pukar hui ho to true, ghanti usi pal baji ho tab bhi, aur sirf ghanti baji ho to false.

## Code likho

Input padho, `wait_turn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m * (n + k)) hai aur extra space O(n) hai.

Aam galti: haare hue task ko zinda chhod dena; wo gaye hue patient ke liye sota rehta hai.

**Waits ki race karao, haare hue ko cancel karo, aur event se poochho kya hua.**
