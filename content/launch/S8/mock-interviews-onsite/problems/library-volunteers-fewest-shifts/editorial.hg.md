## Samasya

**Saare kaam utni kam shifts me daalo jitna hour limit aur clashes allow karein.**

```text
Input   Output
3 5 1   2
3 2 2
2 3
```

Kaam 1 aur 2 theek 5 ghante ki ek shift banate hain, aur kaam 3 akela jaata hai.

## Samasya samjho

- Shift valid hai jab uske ghante `H` se zyada na hon aur koi do kaam na takraayein.
- Shift ke andar kram matter nahi karta.
- `n` zyada se zyada 14 hai, jo sets ke saath kaam karne ka ishaara hai.

> **Note:** Lambai se sort karke greedy bharna hamesha best nahi hota.

## Hal tak pahuncho

### Example 1: jab greedy haar jaata hai

H = 10 aur kaam 4, 4, 3, 3, 3, 3 lo. Sabse lamba pehle se 4+4, phir 3+3+3, phir 3 banta hai: teen shifts. 4+3+3 aur 4+3+3 me sirf do lagti hain.

**Kyun ye example?** Isse dikhta hai ki achhi shift doosre sabse lambe kaam ko chhod bhi sakti hai.

### Brute force

Har kaam purani ya nayi shift me daalo aur sab try karo. Bina limit ke 14 kaamon par ye karib 190 million splits hain.

### Optimal

Kaamon ke set ko bitmask likho. Pehle har wo set mark karo jo ek shift ban sakta hai, use sabse chhote kaam ke bina wale set se banakar. Phir `best[S]` set S ki sabse kam shifts hai. S ka sabse chhota kaam kisi shift T me hoga hi, to S ke andar har valid `T` try karo jisme wo ho aur `1 + best[S − T]` lo. Saare sets aur subsets milkar karib 3^14 hain, paanch million se kam.

## Code likho

Input padho, `fewestShifts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:library-volunteers-fewest-shif-run]]

Time complexity O(3^n) hai aur extra space O(2^n) hai.

Aam galti: ek kaam fix kiye bina saare subsets try karna, jo har split ko kai baar ginta hai.

**Chhote n par dynamic programming ko sets aur unke subsets par chalao.**
