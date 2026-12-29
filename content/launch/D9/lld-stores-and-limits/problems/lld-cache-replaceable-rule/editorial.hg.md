## Samasya

**Seemit keys ki values rakho, aur bahar se aaye object ko tay karne do ki kaun jaaye.**

```text
Input                 Output
9                     -
cache shop 2 recent   -
put shop tea 10       10
put shop dal 90       dal
get shop tea          none
put shop rice 60      -
get shop dal          rice
put shop tea 12       tea oil
put shop oil 150
keys shop
```

`tea` ko padhne se `dal` sabse der se unused key ban jaati hai, isliye `dal` jaati hai. `tea` ki nayi value bhi ek use hai, isliye agli `rice` jaati hai.

## Samasya samjho

- Cache values aur capacity jaanta hai. Rule keys jaanta hai aur ye ki unke saath kya hua. Koi doosre ka kaam nahi dohrata.
- `choose` sirf jawab deta hai. Key tab gayi jab cache `removed` kehta hai.
- Rule tabhi sahi ho sakta hai jab wo har aana, use aur jaana sune.

> **Note:** Rule ek strategy hai jo sunti bhi hai, observer ki tarah.

## Hal tak pahuncho

### Example 1: hostel ki do kitaabon wali shelf

`LeastUsed` ke saath `atlas` aati hai aur do baar padhi jaati hai: teen uses. `novel` aati hai: ek use. `guide` aati hai, aur `guide` ke ginne se pehle `novel` jaati hai. `atlas` ko hatakar wapas laao to uska ek use hai, jaise `guide` ka. `guide` purani hai, isliye agli wahi jaati hai.

**Kyun ye example?** Ek chhote run mein nayi key ki ginti, wapas aayi key ki ginti aur barabari teeno dikhte hain.

### Brute force

Har key ka aana, aakhri use aur ginti cache mein rakho aur rule ke naam par `if` se chuno. Har naya rule cache ko phir kholta hai, aur program ke apne rule ka wahan koi naam nahi.

### Optimal

Har jaane wali key ko ek hi private `drop` se bhejo, jo value delete karta hai aur rule ko batata hai. `evict` matlab `choose` aur phir `drop`; `put` aur `resize` use istemal karte hain. `setRule` naye rule ko maujood keys order mein batata hai. `LeastRecent` ek line rakhta hai aur used key ko ant mein bhejta hai; `LeastUsed` uses aur aakhri moment rakhta hai.

```text
        Cache  -------------------->  «interface» EvictionRule
   get, put, remove                    added(key), used(key)
   keys, resize, setRule               removed(key), choose()
   - key -> value                        ^    ^    ^    ^
   - capacity                            |    |    |    |
                                         |    |    |  LongestName
                         OldestFirst ----+    |    |  (the program's)
                         - keys in a row      |    |
                         LeastRecent ---------+    |
                         - keys in a row           |
                         LeastUsed ----------------+
                         - key -> uses, last use
```

## Code likho

Ek `Cache` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call, O(c) for choose in LeastUsed hai aur extra space O(c) hai.

Aam galti: Nayi key pehle rakhna aur baad mein kisi ko nikaalna. `LeastUsed` mein nayi key ke uses sabse kam hote hain aur wahi turant bahar ho jaati hai.

**Jo faisla karta hai use wo sab sunna chahiye jo faisle ke liye zaroori hai, aur kuch nahi.**
