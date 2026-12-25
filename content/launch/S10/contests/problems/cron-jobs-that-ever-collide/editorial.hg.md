## Samasya

**Repeating jobs ke wo pairs gino jinka kam se kam ek minute common ho.**

```text
Input       Output
5           6
4 6 3 4 5
1 2 0 3 2
```

10 pairs me se 4 me periods ka gcd starts ke difference ko divide nahi karta, isliye 6 pairs takraate hain.

## Samasya samjho

- Job hamesha chalta hai, to der se shuru hona milne se nahi rokta.
- Periods zyada se zyada 100 hain, par jobs 80000 tak.
- Jawab karib 3.2 billion ho sakta hai.

> **Note:** Pehli mulaqat ka minute nahi poocha, sirf ye ki mulaqat hoti hai ya nahi.

## Hal tak pahuncho

### Example 1: common factor wale do periods

Period 6 wala job minute 5 se aur period 4 wala minute 1 se lo. Gcd 2 hai aur difference 4, jo 2 se divide hota hai. Sach me minute 5 dono me hai: 1, 5, 9.

**Kyun ye example?** Isse dikhta hai ki shart me gcd lagta hai, koi ek period nahi.

### Brute force

Har pair ko ek job ke run times par chalkar check karo. 80000 jobs me 3 billion se zyada pairs, bahut slow.

### Optimal

Job i ke times wo numbers hain jinke liye `x ≡ a[i] (mod p[i])`. Do aisi shartein common solution tabhi deti hain jab `a[i] ≡ a[j] (mod gcd(p[i], p[j]))`. To sirf `p` aur `a mod p` matter karte hain. Jobs ko in buckets me gino. Do alag periods ke liye buckets ko gcd ke remainder se jodo aur har remainder par dono ginti multiply karo. Same period me `c` jobs wala bucket `c(c-1)/2` pairs deta hai.

## Code likho

Input padho, `collidingPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cron-jobs-that-ever-collide-run]]

Time complexity O(n + P³) hai aur extra space O(P²) hai.

Aam galti: jawab ko 32 bits me rakhna.

**Do repeating events tab milte hain jab unke starts periods ke gcd ke modulo barabar hon.**
