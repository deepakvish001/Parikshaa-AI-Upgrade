## Samasya

**Kai threads ek total mein bina koi addition khoye kaise jodein?**

```text
Input   Output
2       12
2 3 4
1 5
```

Counter 0 se teen aur chaar plates aati hain, counter 1 se paanch. Threads kisi bhi order mein chalein, total 12 hi hona chahiye.

## Samasya samjho

- `add` purana total read karta hai aur phir naya write karta hai.
- Saare threads ek hi object share karte hain, isliye mutex bhi ek hi hona chahiye.
- `total()` wahi data padhta hai, isliye wo bhi lock leta hai.

> **Note:** mutex apne aap kuch protect nahi karta; kaam tabhi karta hai jab data chhune wala har thread wahi mutex lock kare.

## Hal tak pahuncho

### Example 1: do counters, ek purani value

Total 0 hai. Counter 0 ne 0 read kiya. Uske write se pehle counter 1 ne bhi 0 read kiya. Counter 0 ne 6 likha, counter 1 ne 9. Total 9 bolta hai jabki 15 plates di gayi. Lock ke saath counter 1 tab tak read nahi kar sakta jab tak counter 0 6 na likh de, isliye wo 15 likhta hai.

**Kyun ye example?** yahi wo pal hai jise lock ko band karna hai.

### Brute force

Counters ko ek ke baad ek chalana sahi hai, par phir kai counters rakhne ka matlab nahi: sab sabka wait karte hain.

### Optimal

Class ke andar ek `Mutex` rakho. `add` ke shuru mein `lock_guard<Mutex>` banao: constructor lock karta hai aur function khatam hone par destructor unlock. Ab read aur write doosre threads ke liye ek hi step hai. Threads phir bhi saath chalte hain; sirf ye chhota hissa baari se hota hai.

## Code likho

Ek `TokenCounter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total adds) hai aur extra space O(1) hai.

Aam galti: read aur write ko alag alag lock karna. Har call safe hai par jodi nahi, aur purani value do baar use ho sakti hai.

**Read aur write dono ko ek saath, har baar usi mutex se lock karo.**
