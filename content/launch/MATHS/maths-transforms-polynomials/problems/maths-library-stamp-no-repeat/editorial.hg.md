## Samasya

**Har XOR stamp ke liye `k` books ki lists gino jinme koi book lagataar do baar na ho.**

```text
Input   Output
2 3 2   0 2 2 2
0 1 3
```

Alag books ke 6 ordered pairs stamps 1, 2 aur 3 do-do baar dete hain, aur 0 kabhi nahi.

## Samasya samjho

- `code` me har book ki ek entry hai, to same code ka matlab bhi alag books hai.
- Jawab me `2^m` stamps me se har ek ka ek count hai.
- Sirf padosi din alag hone chahiye; book baad me wapas aa sakti hai.

> **Note:** Array ka XOR transform har index s ke liye values ka sum deta hai, aur sign -1 hota hai jab s AND position me ones ki ginti odd ho. Ye picks ke XOR ko product bana deta hai.

## Hal tak pahuncho

### Example 1: do books aur teen din

Codes 2 aur 3 aur teen din lo. Lists baari-baari chalti hain, to stamps 2 XOR 3 XOR 2 = 3 aur 3 XOR 2 XOR 3 = 2 hain. Stamps 2 aur 3 ko ek-ek list milti hai.

**Kyun ye example?** Isse dikhta hai ki niyam zyada tar lists hata deta hai, to transform ki seedhi power galat hogi.

### Brute force

Har aakhri book aur stamp ke liye lists ki ginti din dar din rakho. 100000 books aur 10^9 din me ye kabhi khatam nahi hota.

### Optimal

Ek transform index pakdo; har book +1 ya -1 hai aur f unka sum hai. List ke baad koi bhi book lagao aur wo case hatao jisme aakhri book dohrati hai, uska sign squared 1 hai. Isse T(j) = f·T(j-1) - (n-1)·T(j-2) milta hai, jahan T(1) = f aur T(2) = f² - n. Term k doubling se nikaalo, har alag f ke liye ek baar, phir wapas transform karke `2^m` se bhaag do.

## Code likho

Input padho, `stampCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-library-stamp-no-repeat-run]]

Time complexity O(n + m · 2^m + 2^m · log k) hai aur extra space O(2^m) hai.

Aam galti: f ki power k lena, ya baad ke har din f - 1 se multiply karna. Hataayi gayi book ka sign is par tika hai ki aakhri book kaunsi thi.

**Padosiyon wala niyam transform ki power ko chhoti recurrence bana deta hai.**
