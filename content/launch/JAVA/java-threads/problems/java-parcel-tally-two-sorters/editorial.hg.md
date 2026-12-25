## Samasya

**Do threads ek shared map mein bina parcel khoye kaise jodein?**

```text
Input           Output
2               5 7
agra 5 pune 7   8 7
pune 1 agra 2   agra 7
                pune 8
```

Pehli jodi se agra `5` aur pune `7` bante hain. Doosri jodi dono mein jodti hai, to agra `7` aur pune `8` ho jaate hain.

## Samasya samjho

- Jodi ke dono parcels do threads ek hi waqt par jodte hain.
- Ek city dono ke liye ek saath nayi ho sakti hai.

> **Note:** thread-safe map har akeli call ko safe banata hai, lagataar do calls ko nahi.

## Hal tak pahuncho

### Example 1: dono sorters se ek hi city

Maano goa `10` par hai aur sorters `4` aur `6` laate hain. `get` phir `put` se dono `10` padhte hain; ek `14` likhta hai, doosra `16`, aur aakhri write bachta hai. Dono hi haal mein jawab galat hai. `merge` se ek thread entry ko `14` karta hai, doosra us entry ka intezaar karta hai, phir `14` mein jodkar `20` banata hai.

**Kyun ye example?** ye dikhata hai ki loss do safe calls ke beech mein hota hai.

### Brute force

Read aur write ke charon taraf map par lock lagao. Parcel nahi khota, par saari cities ka ek hi lock hai, to pune wala sorter agra wale ka intezaar karta hai.

### Optimal

`ConcurrentHashMap.merge(key, value, function)` key na ho to `value` rakh deta hai. Warna purani value ki jagah `function(old, value)` rakhta hai. Ye poora step us key ke liye atomic hai, to beech mein koi thread nahi ghus sakta. `Integer::sum` ke saath function bas jodna hai, aur nayi city ke liye `if` nahi chahiye.

## Code likho

Input padho, `addParcel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: pehle `containsKey` dekhna aur nayi city par `put` karna; dono threads city ko gayab dekh sakte hain aur ek parcel gum ho jaata hai.

**Jab nayi value purani par tiki ho, to map se ek hi call mein karwao.**
