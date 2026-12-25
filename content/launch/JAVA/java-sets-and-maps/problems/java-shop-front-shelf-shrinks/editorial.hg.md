## Samasya

**Jab jagah khud badal sakti ho, tab sirf haal mein use hue items kaise rakhein?**

```text
Input             Output
5 2 2             -
place 1 soap 30   -
place 1 tea 10    30
use 1 soap        tea
place 1 gur 40    2
count 1
```

Soap dekhne se tea sabse purana ho gaya, isliye gur ne tea ko bahar kiya aur do items bache.

## Samasya samjho

- Pehle se maujood item rakhna sirf use update karta hai aur use ginta hai.
- `resize` ek saath kai items nikaal sakta hai.
- Dono shelves kuch share nahi karti.

> **Note:** order aakhri use ka hai.

## Hal tak pahuncho

### Example 1: chhota hota shelf

Jagah 3. a, b, c rakho, phir a use karo. Purane se order b, c, a hai. `resize 1` ko do hatane hain: b, phir c, aur a rehta hai. Phir `place d` chauthi key jodta hai, size 2 ho jaata hai jo 1 se zyada hai, to hook a ko hata deta hai.

**Kyun ye example?** isse dikhta hai ki ghatana tumhara kaam hai aur baad ke naye items hook sambhalta hai.

### Brute force

Use order mein list rakho aur har command par dhoondho. Lagbhag `30000` items aur `30000` commands par ye `10^9` comparisons ke paas hai.

### Optimal

Access order `true` wala `LinkedHashMap` sabse purani entry ko aage rakhta hai. `put` jab nayi key jodta hai to `removeEldestEntry` se poochta hai; `size() > room` lautane par wo purani entry hat jaati hai, aur uski key save karne se pata chalta hai ki kaun gaya. `getOrDefault` bhi use ginta hai. `resize` ke liye `keySet()` par iterator se chalo aur size fit hone tak `remove` karo. Har step constant time hai.

## Code likho

Ek `Shelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `resize` mein sirf number badalna aur hook se safai ki umeed rakhna; wo sirf nayi key par chalta hai aur ek hi hatata hai.

**`removeEldestEntry` ek baar mein ek hi entry sambhalta hai; jagah ghatane ke liye apna loop chahiye.**
