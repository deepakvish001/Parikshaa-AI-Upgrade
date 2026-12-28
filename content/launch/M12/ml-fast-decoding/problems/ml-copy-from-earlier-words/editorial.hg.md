## Samasya

**Gino ki kitni model calls lagti hain jab har call pehle ke text se copy kiye tokens bhi check karti hai.**

```text
Input         Output
1             1 2 3
6 3 2 3
5 1 2 7 5 1
2 7 9
```

Window `5 1` shuru mein milti hai aur draft `2 7 5` deti hai; do tokens sahi hain aur call `9` jodti hai, isliye ek call teeno likh deti hai.

## Samasya samjho

- Har call kam se kam ek token likhti hai, isliye kharab draft se calls kabhi nahi badhti.
- Sabse lambi window pehle dekhi jaati hai; sabse nayi jagah sirf usi lambai ki jagahon mein chunti hai.
- Draft hue tokens refuse hone par bhi gine jaate hain.

> **Note:** Ye tab sabse achha chalta hai jab answer prompt ko dohrata hai, jaise edit aur summary mein.

## Hal tak pahuncho

### Example 1: do tokens ka loop

Text `1 2 1`, answer `2 1 2`, `most = 1`, `k = 2`. Aakhri `1` shuru mein bhi hai, uske baad `2 1` hai. Dono accept hote hain aur call `2` likhti hai. Ek call, 2 accept, 2 draft.

**Kyun ye example?** Yahan draft text ke bilkul ant tak jaata hai, jahan slices aksar galat hoti hain.

### Brute force

Har call mein text mein peeche chalo. 20,000 calls aur 40,000 tokens par ye karodon comparisons hain.

### Optimal

Har window lambai ke liye ek dictionary rakho: window key hai, uske baad ki jagah value. Overwrite karne se sabse nayi jagah rehti hai. Text badhe to wo windows jodo jinke baad ab ek token hai. Phir ek call ko zyada se zyada `most` lookups chahiye.

## Code likho

Input padho, `run_with_copies` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((P + G) * most) hai aur extra space O((P + G) * most) hai.

Aam galti: Aakhri window ko dhoondne se pehle hi dictionary mein daal dena. Wo khud ko dhoond leti hai, aur uske baad kuch nahi hai.

**Yaad rakho har window kahan le gayi thi, phir andaza lagbhag muft hai.**
