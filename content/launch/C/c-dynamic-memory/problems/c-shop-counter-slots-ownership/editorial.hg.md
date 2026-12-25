## Samasya

**Har parcel ka ek block kaise rakhte ho aur har ek theek ek baar wapas karte ho?**

```text
Input    Output
3 4      1 50
1 1 50   2 80
1 2 30   1 50
3 1 2    1 50
2 1      0 0
```

Jagah 1 aur 2 par parcel aate hain. Move jagah 2 ka block wapas karta hai aur use jagah 1 ka pointer deta hai, jo `NULL` ho jaati hai. Aakhri remove ko kuch nahi milta.

## Samasya samjho

- Jagah khaali tabhi hai jab uska pointer `NULL` ho.
- Aakhri line `0 0` honi chahiye: kuch bacha nahi aur kuch do baar wapas nahi.

> **Note:** `give_back(NULL)` safe hai, `free(NULL)` ki tarah.

## Hal tak pahuncho

### Example 1: rakho, le jao, hatao

Jagah 3 par 12 ka parcel rakho, phir use jagah 1 par le jao. Pointer `slot[1]` mein copy hota hai aur `slot[3]` `NULL` ho jaata hai, to ek block hai aur ek hi maalik. Ab jagah 3 hatana kuch nahi karta. Jagah 1 hatane par block wapas hota hai.

**Kyun ye example?** isse dikhta hai ki move maalik badalta hai, blocks ki ginti nahi.

### Brute force

Move par target par naya block lo, price copy karo aur purana wapas karo. Chalta hai, par bina zaroorat ke blocks leta aur lautata hai.

### Optimal

Pehle `remove_parcel` likho: block wapas karo, phir jagah `NULL` karo. `put_parcel` naya block lene se pehle use call karta hai, to purana parcel kho nahi jaata. Move pehle dekhta hai ki `a`, `b` se alag hai aur khaali nahi, phir `b` khaali karta hai, pointer saunpta hai aur `a` saaf karta hai. Band karna har jagah ke liye `remove_parcel` hai.

## Code likho

Input padho, `put_parcel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * m) hai aur extra space O(m) hai.

Aam galti: wapas karne ke baad pointer rakhe rehna, jisse baad mein do baar wapsi hoti hai, ya pointer par likh kar uska block kho dena.

**Ek block, ek maalik, ek free.**
