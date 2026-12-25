## Samasya

**Ghanton ka sabse lamba run dhoondo jiske units, `k` ghante ka ek free block hatane ke baad, budget me aa jayein.**

```text
Input           Output
7 2 6           5 2
4 2 1 6 5 2 3
```

Ghante 2 se 6 ko 16 units chahiye. 6 aur 5 wala block free hai, to 5 bachte hain. 6 ghante ke har run ko generator se 6 se zyada chahiye.

## Samasya samjho

- Free ghante lagataar hote hain, to wo bas `k` sabse bade ghante nahi hain.
- `k` ya usse kam ghanton ke run ka kharcha kuch nahi.
- Jod 32 bit se bade hote hain.

> **Note:** Run ek ghanta lamba hone par uska jod us ghante jitna badhta hai, par best block zyada se zyada utna hi badhta hai. Isliye generator ka hissa kabhi ghatta nahi.

## Hal tak pahuncho

### Example 1: ek bada block jo run peeche chhod deta hai

`k` = 2, budget 3 aur ghante 9 9 1 1 1 1 1 lo. Ghante 1 se battery 9 9 sambhalti hai aur 1 wale teen aur ghante aa jaate hain: lambai 5. Ghante 2 se best block sirf 10 hai, aur 9 1 1 1 1 1 ko uske baad 4 chahiye. To ghante 1 se 5 jeette hain.

**Kyun ye example?** Baayan sira chalne par best block badal jaata hai.

### Brute force

Har pehla aur aakhri ghanta try karo aur raaste me best block rakho. Sabse bade size par ye karib 5 billion steps hain.

### Optimal

Run badhne par kharcha ghatta nahi, isliye daayan sira aage badhao aur baayan sira tabhi khisakao jab kharcha budget se upar ho. Best block ke liye block starts ko ghatte jod wale deque me rakho: naya block peeche se saare kamzor hatata hai, aur window se baayein wale starts aage se nikalte hain. Har start ek baar aata aur ek baar jaata hai, to kaam linear hai.

## Code likho

Input padho, `longestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:factory-battery-block-longest-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: block sums ka ek hi chalta maximum rakhna. Wo block chale jaane ke baad bhi bada bana rehta hai.

**Window tab chalti hai jab tum dikha sako ki badhne par kharcha kabhi ghatta nahi.**
