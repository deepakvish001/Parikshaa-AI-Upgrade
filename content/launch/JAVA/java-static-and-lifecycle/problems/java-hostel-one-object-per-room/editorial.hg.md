## Samasya

**Class har room number ke liye bilkul ek object kaise de?**

```text
Input     Output
4         1 1
knock 7   2 1
knock 3   1 2
knock 7   2
made
```

`7` par pehla knock object number `1` banata hai, `3` par knock object number `2`. `7` par agla knock purana object dhoond leta hai, jiski ginti `2` ho jaati hai.

## Samasya samjho

- `of(R)` naya object bana bhi sakta hai aur sirf purana bhi de sakta hai.
- Har room ki knock ginti alag hai, par serial numbers aur `made()` saare rooms ko milakar chalte hain.
- Hostel se bahar ka number kuch bhi nahi banata.

> **Note:** do objects par `==` poochta hai ki kya dono ek hi object hain.

## Hal tak pahuncho

### Example 1: purane room par wapas

Koi room `12` par knock karta hai: array mein uski jagah khali hai, to serial `1` wala object banta hai aur uske knocks `1` hote hain. Room `40` par knock serial `2` banata hai. Ab phir room `12`: uski jagah bhari hai, isliye `new` nahi chalta, aur wahi object apna doosra knock ginta hai.

**Kyun ye example?** isse dikhta hai ki serial pehle use ke order se tay hota hai, room number se nahi.

### Brute force

Objects ko list mein rakho aur har baar number ke liye list mein dhoondo. Sahi hai, par class wo search karti hai jiska jawab room number seedha de sakta hai.

### Optimal

Private constructor ka matlab hai ki class ke bahar koi code `new Room()` nahi likh sakta. To har object ko `of` se guzarna hi padta hai. Method static hai kyunki wo tab call hota hai jab koi object nahi hota. Wo ek static array rakhta hai jisme har number ki ek jagah hai. Jagah `null` ho to object banakar wahan rakhta hai; har haal mein wahi deta hai jo wahan rakha hai. Knock ginti normal field hai, har object ki apni, jabki bane hue objects ki ginti static hai.

## Code likho

Ek `Room` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(200) hai.

Aam galti: har call par naya object banana. Ek knock par jawab theek lagta hai, doosre par toot jaata hai.

**Factory method tay karta hai ki naya object milega ya purana.**
