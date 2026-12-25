## Samasya

**Shabdon ko do lines me aise baanto ki lambi line sabse chhoti ho.**

```text
Input     Output
4         8
4 3 2 5
```

Har shabd ke saath ek space ginne par items 5, 4, 3 aur 6 hain. Total 18 ka aadha 9 hai, aur 5 + 4 wahan pahunchta hai. Har line 9 - 1 = 8 hai.

## Samasya samjho

- Shabdon ka kram free hai, sirf ye maayne rakhta hai ki shabd kis line par gaya.
- k shabd wali line me k - 1 spaces hote hain.
- Madad n ki limit se nahi, jod ki limit se milti hai.

> **Note:** Har shabd me 1 jodne se line ki chaudai uske jod minus 1 ban jaati hai.

## Hal tak pahuncho

### Example 1: das barabar shabd

2 akshar ke das shabd size 3 ke das items hain. Inhe 1, 2, 4 aur 3 shabdon me baandho, to sizes 3, 6, 12 aur 9 hain. 0 se 10 tak har ginti ab bhi ban sakti hai. Har line par paanch shabd, chaudai 14.

**Kyun ye example?** Isse dikhta hai ki aakhri bundle me bacha hua maal hota hai aur use chhodna nahi hai.

### Brute force

Saare 2^n splits azmao. Har shabd ke liye ek bitset shift bhi karo to das lakh bits par karib 10^5 pass lagte hain.

### Optimal

Lambi line = total minus aadhe tak ka best sum minus 1. Alag sizes ka jod zyada se zyada karib 2·10^6 hai, isliye wo sirf karib 2000 hain. Jo size c baar aaye wo 1, 2, 4, ... aur baaki ke bundles banta hai. Kuch hazaar shift-aur-OR steps bachte hain.

## Code likho

Input padho, `narrowestBanner` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-line-banner-shortest-width-run]]

Time complexity O(T · √T / 64), T is the total of len[i] + 1 hai aur extra space O(T / 64) hai.

Aam galti: sabse lamba shabd pehle chhoti line par rakhna. Chhote cases pass hote hain, 5, 5, 3, 3, 3 par fail.

**Chhota total matlab alag values kam, to repeats ko bundle karo.**
