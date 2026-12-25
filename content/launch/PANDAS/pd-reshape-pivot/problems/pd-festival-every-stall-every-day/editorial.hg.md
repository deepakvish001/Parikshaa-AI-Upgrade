## Samasya

**Har stall ka har din ka total kaise likhein, jahan kuch nahi aaya wahan 0?**

```text
Input        Output
1            4
3            chaat 1 30
toys 2 50    chaat 2 0
chaat 1 30   toys 1 0
toys 2 20    toys 2 70
```

Do stalls aur do din se chaar lines banti hain. Unme se do ki koi receipt nahi, wahan 0 hai.

## Samasya samjho

- Mele ke din wahi hain jo us mele ki kisi bhi receipt mein dikhte hain.
- Ek din ki ek stall ki kai receipts se ek line banti hai.

> **Note:** jis din ka kisi receipt mein zikr nahi, wo register mein nahi hai.

## Hal tak pahuncho

### Example 1: grid mein khaali jagah

Stall `a` ki din 3 par 4 aur 6 ki receipts hain, aur stall `b` ki din 7 par 5 ki ek. Group karne par do totals: (a, 3) 10 hai aur (b, 7) 5. Din unstack karne par columns 3 aur 7, rows a aur b wala grid banta hai, jisme do khaali jagah 0 ho jaati hain. Stack grid ko row dar row padhta hai: a 3, a 7, b 3, b 7.

**Kyun ye example?** har stall doosri se ek din udhaar leta hai, jo sirf group karne se kabhi nahi hota.

### Brute force

Totals dictionary mein rakho aur har stall ko har dikhe din ke saath loop karo, jode ke na hone par 0 lo. Seedha aur sahi hai.

### Optimal

`groupby(["stall", "day"]).sum()` do-level index wali Series deta hai jisme sirf asli jode hain. `unstack("day", fill_value=0)` dinon ko columns banata hai, to har stall ko har din milta hai. `stack()` unhe wapas index mein laata hai, stall bahar aur din andar, dono sorted.

## Code likho

Input padho, `full_register` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + s d) hai aur extra space O(n + s d) hai.

Aam galti: stall wala level unstack kar dena, jisse register din dar din likha jaata hai.

**Poora grid dekhne ke liye unstack, phir lamba banane ke liye stack.**
