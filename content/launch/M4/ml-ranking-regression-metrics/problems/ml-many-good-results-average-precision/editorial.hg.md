## Samasya

**Har search ko uski har achhi book par precision se score do, phir un searches par mean lo jinki dukaan mein koi achhi book hai.**

```text
Input           Output
2               0.666667 2
2 3             0.791667 2
3 4
2 1
1 0 1 0 1 0 0
2 5
1 3
1 2
1 0 1 1
```

Case 1 mein search 1 ki achhi books jagah 1 aur 3 par hain, precision 1 aur 2/3; unka sum 2 se divide karke 0.833333 hai. Search 2 ka score 0.5 hai, aur mean 0.666667.

## Samasya samjho

- `lengths` flat array `rel` ko lists mein kaatta hai; list khaali bhi ho sakti hai.
- `totals` mein poori dukaan ki achhi books hain, dikhi hon ya nahi.
- Number `k` list ko kaatta hai aur divisor ko bhi rokta hai.

> **Note:** Dukaan ki chaar achhi books mein se ek jagah 1 par ho, to ye perfect search nahi hai. Jo mila usi se divide karne par wo perfect lagti.

## Hal tak pahuncho

### Example 1: do chhoti lists

k = 2 lo aur lists `0 1 1` aur `1`, totals 2 aur 3. List 1 mein sirf jagah 2 ginti hai: (1/2) / 2 = 0.25. List 2 mein: 1 / min(2, 3) = 0.5. Mean 0.375 hai.

**Kyun ye example?** Ek list k se kat jaati hai aur doosri ki kuch books kabhi dikhi nahi.

### Brute force

Har list ko loop se padho, gino aur jodo. Ye sahi hai, par Python mein 200,000 values matlab har k ke liye 200,000 dheeme steps.

### Optimal

`rel` ka ek running sum lo. List shuru hone se theek pehle ka sum pichhli lists ka hai, use ghata do: jo bacha wahi $h_j$ hai. Jagah index minus start, plus 1 hai. Jin achhi books ki jagah k tak hai unhe rakho, aur $h_j / j$ ko search number ke hisaab se jodo.

## Code likho

Input padho, `mean_ap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N + q) hai aur extra space O(N + q) hai.

Aam galti: Total 0 wali search ko 0 maan kar gin lena. Jis search ka jawab koi de hi nahi sakta tha, wo mean ko neeche kheench leti hai.

**Jo mumkin tha usse divide karo, jo mila usse nahi.**
