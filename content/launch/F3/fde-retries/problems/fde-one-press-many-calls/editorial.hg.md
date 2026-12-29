## Samasya

**Nikalo ki ek baar dabane par courier ke saath kya hota hai, jab har layer dohraati hai aur courier chup hai.**

```text
Input
1
[{"name": "till", "tries": 2, "timeout": 21, "wait": 3}, {"name": "connector", "tries": 2, "timeout": 10, "wait": 1}]

Output
{"calls": 4, "failed_at": 45, "late": 0, "most_open": 1}
```

Upar do tries aur neeche do, yaani chaar calls. Counter theek utna rukta hai jitna ek run chalta hai, isliye na kuch saath chalta hai na kuch der se aata hai.

## Samasya samjho

- `failed_at` do numbers par tika hai: counter ka `timeout` aur neeche wala kitni jaldi haar maanta hai.
- Upar timeout hone ke baad bhi neeche ki calls chalti hain, isliye wo har haal mein gini jaati hain.
- Der se aayi call hi khatarnaak hai: wo aisa pickup book kar sakti hai jise clerk fail samajhta hai.

> **Note:** Ilaaj seedha saada hai. Tries ek hi layer mein rakho, baaki mein 1, aur har layer ka `timeout` neeche wale run se lamba rakho.

## Hal tak pahuncho

### Example 1: jaldbaaz counter

Counter ki 2 tries, `timeout` 5, `wait` 2. Connector ki 3 tries, `timeout` 4, `wait` 1, yaani uska run 14 chalta hai. Runs 0 aur 7 par shuru hote hain, calls 0, 5, 10 aur 7, 12, 17 par. Counter 12 par "failed" kehta hai: do calls der se hain.

**Kyun ye example?** Counter 12 par nipat gaya, par courier par aakhri call 21 par khatam hoti hai.

### Brute force

Har program ko object bana kar events ki queue se chalao. Jaanchne ke liye achha hai, par wo har run ka har start, timeout aur "failed" sambhalta hai, aur 5000 calls par ek sheet mein ye hazaaron hote hain.

### Optimal

Ek layer ka har run ek jaisa dikhta hai. Use uski courier calls ke starts aur lambai se batao, aur courier se shuru karo. Upar ki har layer ke liye ek try `timeout` aur neeche ki lambai mein se chhote jitni chalti hai; har try ke liye starts ki ek copy lo. Ant mein `failed_at` se aage ke starts gino, aur saare starts aur ends par chalo, ends pehle.

## Code likho

Input padho, `one_press` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c log c) for c calls at the courier hai aur extra space O(c) hai.

Aam galti: Tries ko guna karke ruk jaana. 27 sahi hai, par customer ki pareshani wo calls hain jo "failed" ke baad aati hain.

**Layers ki tries guna hoti hain, aur upar ka timeout neeche kuch nahi rokta.**
