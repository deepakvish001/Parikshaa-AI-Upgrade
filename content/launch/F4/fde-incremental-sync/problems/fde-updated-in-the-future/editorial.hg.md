## Samasya

**Har store se uske apne time mein poocho, aur uske changes hamare time mein dikhao.**

```text
Input
1
{"stores": {"Agra": [{"lot": "A-1", "bags": 40, "changed_at": "2026-12-29 13:50:10"}, {"lot": "A-2", "bags": 25, "changed_at": "2026-12-29 14:00:00"}]}, "visits": [{"store": "Agra", "served_at": "2026-12-29 14:00:00", "our_now": "2026-12-29 14:00:00"}]}

Output
{"marks": {"Agra": "2026-12-29 14:00:00"}, "visits": [{"asked": [null], "rows": [{"age_min": 9, "bags": 40, "changed_at": "2026-12-29 13:50:10", "lot": "A-1"}, {"age_min": 0, "bags": 25, "changed_at": "2026-12-29 14:00:00", "lot": "A-2"}]}]}
```

Agra ki ghadi hamari ghadi se milti hai, isliye kuch nahi khisakta. 13:50:10 ka change 590 second purana hai, aur `590 // 60` 9 hai.

## Samasya samjho

- `served_at` aur `changed_at` ek hi ghadi ke hain, isliye unka fark sahi hai, wo ghadi kitni bhi galat ho.
- `our_now` aur `served_at` ek hi pal hai jo do ghadiyon par dikha. Unka fark batata hai ki store kitna hata hua hai.

> **Note:** Kai web servers aisa time khud bhejte hain, har jawab ke `Date` header mein.

## Hal tak pahuncho

### Example 1: 10 minute peeche chalne wala store

Wo apne 08:00 par jawab deta hai jab hamari ghadi 08:10 dikhati hai. Ek lot uske 07:55 par badla. Age 5 minute hai. Hamari ghadi par change 08:05 ka tha. Agla sawaal 08:00 se maangta hai.

**Kyun ye example?** Teeno jawab times ki alag alag jodi se bante hain.

### Brute force

Asli dates se age nikalo aur hamare time se utna hi peeche jao. Numbers wahi aate hain, isliye ye achha check hai.

### Optimal

Store ke apne mark se maango. `served_at` aur `our_now` ko seconds mein badlo aur fark lo. Har row ke `changed_at` mein wo fark jodo, aur age `served_at` aur `changed_at` ke beech se lo. `served_at` ko jaisa aaya waisa save karo.

## Code likho

Input padho, `take_from_store` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) per visit for m rows received hai aur extra space O(m) hai.

Aam galti: `our_now` ko mark banana. Aage chalne wale store mein kuch nahi khota aur test achha dikhta hai; peeche wale mein har baar lots khote hain.

**Do times ko ghatane ya milane se pehle poocho ki har ek kiski ghadi ka hai.**
