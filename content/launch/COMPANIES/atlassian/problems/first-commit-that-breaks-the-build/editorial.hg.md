## Samasya

**Wo pehla commit batao jiske baad koi compile link loop par ho.**

```text
Input   Output
3 5     4
1 2 0
2 1 0
2 3 1
3 1 0
1 3 1
```

Commit 3 ke baad loop sirf module 1 aur 2 ke beech hai, run-time links ka. Commit 4, 3 se 1 jodta hai, aur ab 2, 3 aur 1 ek loop banate hain jisme compile link 2 se 3 hai.

## Samasya samjho

- Har line `u` se `v` tak ek link jodti hai; `t = 1` strict hai.
- Sirf run-time links wala loop allowed hai.
- Jawab `0` matlab saare `m` commits safe hain.

> **Note:** Naya commit run-time link ho tab bhi build tod sakta hai, kyunki wo purane compile link ke gird loop band kar sakta hai.

## Hal tak pahuncho

### Example 1: der se band hone wala loop

Links 1 se 2 (compile), 2 se 3 (run-time) aur 3 se 1 (run-time) lo. Do commits ke baad koi loop nahi. Teesra loop banata hai, aur usme compile link hai, to jawab 3 hai.

**Kyun ye example?** Todne wala commit compile link nahi hai. Isse dikhta hai ki sirf naye compile links check karna kaafi nahi.

### Brute force

Commits ek-ek karke jodo aur har compile link ke liye wapsi ka raasta dhoondo. 60000 commits par ye kai billion steps hai.

### Optimal

Links kabhi hatte nahi, to toota build toota hi rehta hai. Isliye pehla toota prefix binary search se milta hai, karib 16 tries. Ek prefix ke liye explicit stack se strongly connected components nikaalo; compile link loop par tabhi hai jab uske dono sire ek hi component me hon. Sirf "loop hai ya nahi" check kaafi nahi, kyunki run-time loops theek hain.

## Code likho

Input padho, `firstBreak` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-commit-that-breaks-the-b-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: topological sort me bache modules ko hi "loop" maan lena; loop ke neeche latke modules bhi bach jate hain.

**Jab cheezein sirf judti hain, to time par binary search badalte graph ko fixed bana deta hai.**
