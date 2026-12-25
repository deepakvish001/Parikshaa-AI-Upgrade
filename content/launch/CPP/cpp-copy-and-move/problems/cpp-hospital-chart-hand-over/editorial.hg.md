## Samasya

**Kaunsi class apni readings aur stamp bina copy kiye aage deti hai?**

```text
Input   Output
2 2     stamp moved
3 5     chart moved 1
1 9     0 0 1 3
1 1 2   1 3 5 7
3 2     left 0
```

Move pehle stamp member banata hai, isliye `stamp moved` print hota hai, phir body `chart moved 1` print karti hai. Desk 1 par ward 0 aur size 0 bachta hai; desk 2 par ward 1 aur readings 5, 6, 7.

## Samasya samjho

- Hand over ka kharcha 1 reading aur 500000 readings ke liye same hona chahiye.
- Purana chart abhi zinda hai: use dekh, dobara move ya destroy kiya ja sakta hai.

> **Note:** `std::move` khud kuch move nahi karta; wo bas move constructor ko chunne deta hai.

## Hal tak pahuncho

### Example 1: do hand overs

Desk A par ward 3 ki readings 4 aur 5 hain. `handOver` move constructor bulata hai: stamp move hota hai, pointer aur length 2 naye chart ko jaate hain, aur A ko null pointer aur length 0 milta hai. A ko dobara hand over karna khali chart move karta hai: wahi do lines, ward 0 ke saath.

**Kyun ye example?** khali hua chart bhi valid object hai.

### Brute force

Nayi memory banao, har reading copy karo aur purana array delete karo. Output same hai, par 500000 readings ke 15000 hand overs arbon copies hain.

### Optimal

Initialiser list mein `o.len` aur `o.r` lo, aur `stamp(std::move(o.stamp))` likho. Body mein `o.len = 0` aur `o.r = nullptr` karo, taaki purana destructor kuch free na kare. `handOver` `std::move(c)` wali ek line hai.

## Code likho

Ek `Chart` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) a hand over hai aur extra space O(k * len) hai.

Aam galti: `stamp(o.stamp)` likhna. Yahan `o` ka naam hai, isliye wo lvalue hai aur stamp copy hota hai.

**Naam wali cheez hamesha lvalue hai; har step par `std::move` dobara kaho.**
