## Samasya

**k-vi pahunchne wali bori ka minute aur use laane wala porter dhoondo.**

```text
Input    Output
2 5      9 2
2 2 5
3 10 0
```

Order me arrivals minute 2, 3, 4, 6, 9 par hain. Paanchvi, minute 9 wali, porter 2 ki hai.

## Samasya samjho

- `a`, `s` aur `r` har porter ke apne hain.
- Chai `s` boriyon ke baad hi hoti hai, to `s` number wali bori chai se pehle pahunchti hai.
- `k` ek billion tak hai, to boriyan ek-ek karke nahi bana sakte.

> **Note:** Ek hi minute ke arrivals porter number ke order me hote hain.

## Hal tak pahuncho

### Example 1: do porter, ek chai wala

Porter 1 ka `a = 2`, `s = 2`, `r = 3` hai, to wo 2, 4, 9, 11 par aata hai. Porter 2 ka `a = 4` hai aur chai nahi, to 4, 8, 12. `k = 4` ke liye minute 4 tak 3 boriyan hain aur minute 8 tak 4. To minute 8 aur porter 2.

**Kyun ye example?** Isme chai ka gap bhi dikhta hai aur ek saanjha minute bhi.

### Brute force

Har porter ke arrivals likh kar sort karo. Asli limits par billions entries lagengi.

### Optimal

Ek porter `s*a + r` minute ka cycle dohrata hai aur har cycle me `s` boriyan laata hai. Minute `T` tak wo `(T / cycle) * s` plus `min(s, rest / a)` boriyan laata hai, jahan `rest` remainder hai. Saare porters ka jod `T` badhne par kabhi ghat-ta nahi, to wo pehla `T` binary search karo jiska jod `k` tak pahunche. Us minute se pehle `count(T-1)` boriyan hain. To theek `T` par aane walon me, porter order se, number `k - count(T-1)` wala chahiye. Jod `k` hote hi ruk jao, taaki wo chhota rahe.

## Code likho

Input padho, `kthSack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tea-break-kth-sack-arrival-run]]

Time complexity O(n log T) hai aur extra space O(n) hai.

Aam galti: `s` ke saath `min` bhool jaana. Tab porter chai peete hue bhi boriyan laata dikhta hai.

**Events list na kar sako, to ek time tak unhe gino aur time par search karo.**
