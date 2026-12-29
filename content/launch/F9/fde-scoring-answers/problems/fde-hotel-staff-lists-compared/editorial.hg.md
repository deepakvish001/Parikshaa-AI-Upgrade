## Samasya

**Har field ke liye wo resumes batao jinki list alag hai; set ki tarah, bag ki tarah ya kram ke saath milakar.**

```text
Input
1
{"kinds": {"languages": "set", "jobs": "bag", "cities": "list"}, "resumes": [{"id": 4, "key": {"languages": ["Hindi", "Nepali"], "jobs": ["Hotel Sagar", "Lotus Inn"], "cities": ["Goa", "Delhi"]}, "read": {"languages": ["Nepali", "Hindi"], "jobs": ["Lotus Inn", "Hotel Sagar"], "cities": ["Goa", "Delhi"]}}, {"id": 9, "key": {"languages": ["English"], "jobs": ["Hill View", "Hill View"], "cities": []}, "read": {"languages": ["English", "Hindi"], "jobs": ["Hill View"], "cities": null}}]}

Output
{"cities": [], "jobs": [9], "languages": [9]}
```

Resume 4 mein sirf wo kram alag hai jisse fark nahi padta. Resume 9 mein ek language zyada hai aur ek job kam.

## Samasya samjho

- `kinds` har field ke baare mein customer ka faisla hai, data se lagaya andaaza nahi.
- Record ek dict hai, aur Python dicts ko na `set` mein daal sakta hai na sort kar sakta hai.
- Gayab field, `null` aur `[]` ka matlab ek hi hai.

> **Note:** Ye report poori list ke liye sirf sahi ya galat kehti hai. Uske kitne items mile, ye agla sawaal hai aur uske apne numbers hote hain.

## Hal tak pahuncho

### Example 1: ek waiter ki jobs

Key: Sagar, Sagar, Lotus. Read: Sagar, Lotus, Lotus. Set ki tarah dono Sagar aur Lotus hain, yaani barabar. Bag ki tarah pehli mein Sagar do baar hai aur doosri mein ek baar, yaani galat.

**Kyun ye example?** Dono mein teen items aur wahi do naam hain, isliye sirf ginti unhe alag karti hai.

### Brute force

Ek list ke har item ko doosri ki copy mein kaato. Ye dicts par waise hi chalta hai, par k items ke liye lagbhag k² comparisons lagte hain.

### Optimal

Har item ko ek text banao jisme naam sorted hon. Ab set, sorted list aur seedhi list, sab aasaani se milte hain, aur ek chhota function field ke kind ke hisaab se sahi shape deta hai.

## Code likho

Input padho, `wrong_lists` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k log k) for a list of k items hai aur extra space O(k) hai.

Aam galti: Bag ko wahi alag items aur wahi length se check karna. Tab Sagar do aur Lotus ek, Sagar ek aur Lotus do jaisa lagta hai.

**Har list ko us shape mein lao jisme theek wahi bache jo matter karta hai, phir ek seedhe `!=` se milao.**
