## Samasya

**`k` sabse bade alag marks kaunse hain, bada pehle, original list ko chhede bina?**

```text
Input               Output
6 3                 90 85 72
72 90 85 90 60 85   72 90 85 90 60 85
```

Bade se chhote sort karke aur repeats hata kar 90, 85, 72, 60 milte hain, aur `limit(3)` pehle teen rakhta hai.

## Samasya samjho

- "Alag" matlab mark kitni bhi baar aaye, ek hi baar dikhega.
- Doosri output line saabit karti hai ki tumhare method ne list nahi chhedi.

> **Note:** `k` alag marks ki ginti se bada bhi ho sakta hai, ya zero.

## Hal tak pahuncho

### Example 1: do students ka same top mark

`k = 2` aur marks `50 80 80 70` lo. Bade se chhote sort karne par 80 80 70 50 milta hai. `distinct` se 80 70 50. `limit(2)` se 80 70. Agar `limit` pehle hota to 80 80 bachta, aur `distinct` sirf 80 chhodta.

**Kyun ye example?** isse dikhta hai ki steps ka order matter karta hai.

### Brute force

Poori list scan karke pichhle se chhota sabse bada mark dhundo, aur ye `k` baar karo. 2000 marks aur `k` 2000 ke paas ho to lagbhag chaalis lakh looks, yahan theek hai, par haath se kaafi code likhna padta hai.

### Optimal

`sorted` stream mein behne waale items ko order karta hai, peeche ki list ko nahi. `distinct` `equals` se barabar items hatata hai, jo `Integer` ke liye same number hai. `limit(k)` zyada se zyada `k` items aage jaane deta hai. Phir `collect` nayi list banata hai. `limit(0)` empty list deta hai, aur bada `k` sab kuch jaane deta hai.

## Code likho

Input padho, `topMarks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `marks.sort(...)` call karna, jo caller ki zaroori list ka order badal deta hai, ya `limit` ko `distinct` se pehle rakhna.

**Har step pichhle step ka bheja hua leta hai, isliye unka order answer ka hissa hai.**
