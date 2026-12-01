Seedhe idea se shuru karo. Har start `s` ke liye, 0 se n - k tak, `a[s]` se `a[s + k - 1]` tak jodo.

```text
best = -infinity
for s = 0 to n - k:
    sum = 0
    for j = s to s + k - 1:
        sum = sum + a[j]
    best = max(best, sum)
```

Bahar wala loop n - k + 1 baar chalta hai. Andar wala loop k baar. To kharcha lagbhag (n - k + 1) · k additions hai. Ye **O(nk)** hai.

Ye kab bahut dheema hai? n = 2·10^5 aur k = 10^5 lo. Tab lagbhag 10^5 windows hain, har ek me 10^5 additions: 10^10 kadam. Judge ek second me lagbhag 10^8 se 10^9 simple kadam deta hai. To ye buri tarah fail hota hai.

Ab dekho kaam kya dohraata hai. Ravi ki din 1 se 4 aur din 2 se 5 wali windows din 2, 3 aur 4 share karti hain. Dheema tareeka un 3 dinon ko do baar jodta hai. Lagbhag saara kaam dohraav hai.

> **Note:** Agar k bahut chhota hai (jaise 3) ya n chhota hai, to dheema tareeka theek hai. Tez wale ko jaanchne ke liye ye ek achha brute force bhi hai.
