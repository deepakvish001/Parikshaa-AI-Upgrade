## Samasya

**Bahut threads slow results kaise baantein ki har key ek baar bane aur alag keys ek doosre ka wait na karein?**

```text
Input     Output
2         16 16 7 | 2
3 5 5 2   7 16 28 | 1
3 2 5 9
```

Sample 1 mein do threads key 5 poochhte hain. Ek use banata hai aur doosra usi jawab ka wait karta hai, isliye round 1 mein do calls hain, 5 aur 2 ke liye ek ek.

## Samasya samjho

- Bana hua result bina nayi call ke milta hai.
- "Kaam chal raha hai" teesri state hai, absent aur ready ke beech.

> **Note:** Saadi values wala map ye nahi bata sakta ki koi pehle se kaam kar raha hai.

## Hal tak pahuncho

### Example 1: do threads, ek key

Threads A aur B key 4 maangte hain. A khaali future daalta hai aur `null` wapas paata hai, to A owner hai. B ki `putIfAbsent` wahi future lautati hai, aur B `join()` karke sota hai. A bina lock ke `slow` call karta hai, phir `complete`. B usi number ke saath jaagta hai. Beech mein key 9 maangne wala thread apna future banata hai aur nahi rukta.

**Kyun ye example?** Isse dikhta hai ki wait sirf ek key ke future par hota hai, kisi shared cheez par nahi.

### Brute force

`HashMap` ke upar poore `get` par lock lagao. Kuch do baar nahi banta, par ek slow key har phone ko rok deti hai, un figures wale ko bhi jo pehle se pata hain.

### Optimal

`CompletableFuture` values rakho. `putIfAbsent` atomic hai, to theek ek thread key ka owner banta hai. Wo map call lautne ke baad compute karta hai, to map ka koi hissa pakda nahi rehta. Baaki sab owner ke future par `join` karte hain. Slow kaam `computeIfAbsent` ke andar chalana saaf dikhta hai, par wo map ka ek bin pakde rakhta hai, aur usi bin wali doosri key wait karti hai.

## Code likho

Ek `StatsCache` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * m) hai aur extra space O(q * m) hai.

Aam galti: Pehle `containsKey` check karke baad mein compute karna. Pehla result store hone se pehle check karne wala har thread dobara compute karta hai.

**Pehle map mein vaada rakho, slow kaam map ke bahar karo.**
