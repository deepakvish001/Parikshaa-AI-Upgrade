## Samasya

**`k` points ko un threads mein kaise baantein jinhe ek saath kai chahiye, aane ke order mein?**

```text
Input    Output
3 5      testing: 4
in 4 2   testing: 4
in 7 2   testing: 7
out 4    testing: 7 9
in 9 1   testing: 9
out 7
```

`3` points hain aur loco 4 ke paas `2`. Loco 7 ko `2` chahiye to wo rukta hai. 4 ke jaane par 7 andar aata hai, aur loco 9 bacha hua ek point le leta hai.

## Samasya samjho

- `need` points ek saath milte hain ya bilkul nahi.
- Baad wala loco pehle wale se aage nahi ja sakta.
- Fail hone wale test se points kho nahi sakte.

> **Note:** lock hota to ek waqt mein ek hi loco test kar paata.

## Hal tak pahuncho

### Example 1: line ke aage bada loco

`k = 3` lo. Loco 1 ke paas `2` hain. Loco 2 ko `3` chahiye to wo rukta hai. Loco 3 ko sirf `1` chahiye aur ek point free hai, par 2 ne pehle maanga tha, to 3 bhi rukta hai. 1 ke jaane par loco 2 teeno `3` le leta hai.

**Kyun ye example?** ye dikhata hai ki fairness se badal jaata hai ki andar kaun aayega.

### Brute force

`synchronized` ke andar queue aur free ginti rakho aur `wait` karo jab tak tumhara loco aage na ho aur points kaafi free na hon. Chalta hai, par queue aur jagaane ka kaam khud likhna padta hai.

### Optimal

`Semaphore(k, true)` ye pehle se karta hai. `acquire(need)` tab tak rukta hai jab tak `need` permits free na hon aur unhe ek hi step mein leta hai, to rukne wala thread kuch nahi pakadta. Fair setting callers ko aane ke order mein serve karti hai. `test.run()` ko `try` mein aur `release(need)` ko `finally` mein rakho: phir points normal end aur exception dono ke baad wapas aate hain, aur exception upar bhi jaata hai.

## Code likho

Ek `PowerYard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: loop mein `acquire()` call karna, jisse do locos aadhe aadhe points pakad kar hamesha ruke rehte hain; ya `true` bhoolna, jisse chhota naya loco aage nikal jaata hai.

**Saare permits ek call mein lo, aur `finally` mein lautao.**
