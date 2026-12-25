## Samasya

**Har area ke letters ki list kaise rakhein, jahan sirf asli letter hi area banaye?**

```text
Input          Output
5              7 9
put 1 agra 7   2
put 1 kota 3
put 1 agra 9
show 1 agra
areas 1
```

Agra ke dono letters 7, 9 ke order mein rehte hain. Kota doosra area banata hai, isliye `areas` 2 hai.

## Samasya samjho

- Har counter alag object hai, isliye map field hona chahiye, `static` nahi.
- Program tumhari di hui lists badalta hai, isliye copy do.
- Bina letter wala area key nahi hona chahiye.

> **Note:** dekhna aur banana do alag kaam hain.

## Hal tak pahuncho

### Example 1: khaali counter se sawaal

Shuru mein kuch nahi. `show pune` ko key nahi milti, wo khaali list deta hai, aur map mein ab bhi koi key nahi. `put pune 4` `computeIfAbsent` chalata hai: key nahi hai, to nayi list banti hai, map mein rakhi jaati hai aur lautti hai, aur usmein 4 judta hai. `put pune 2` ko key mil jaati hai aur wahi list wapas aati hai, to khaane mein 4 aur 2 hain. `take pune` key hata kar wahi list deta hai, aur `areas` phir 0 hai.

**Kyun ye example?** isse dikhta hai ki key sirf `put` hi jod sakta hai.

### Brute force

Har letter ko uske area ke saath ek lambi list mein rakho aur har sawaal par use filter karo. `20000` operations par ye crore-on checks ban sakte hain.

### Optimal

`HashMap<String, List<Integer>>` naam se khaana turant dhoondh leta hai. `computeIfAbsent` key ki list deta hai aur key na ho to pehle banata hai, isliye `put` ek line ka hai. `getOrDefault` fallback deta hai par map mein rakhta nahi, to `show` use `new ArrayList<>(...)` mein lapetta hai. `remove` purani list deta hai aur key hata deta hai, isliye `size()` hamesha bhare hue areas ki ginti hai.

## Code likho

Ek `PigeonHoles` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + printed) hai aur extra space O(q) hai.

Aam galti: `show` mein `computeIfAbsent` lagana, jisse khaali khaana reh jaata hai aur `areas` use bhi ginta hai.

**Jodne ke liye `computeIfAbsent`, dekhne ke liye `getOrDefault`.**
