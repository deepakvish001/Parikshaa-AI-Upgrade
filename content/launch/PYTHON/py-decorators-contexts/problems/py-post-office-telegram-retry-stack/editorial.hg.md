## Samasya

**Kaunsa arguments wala decorator fail hui call ko dobara chalata hai, sirf chuni hui errors par aur sirf kuch baar?**

```text
Input            Output
1                1 send ok Agra:w1 3
1                1 send ok Agra:w2 4
3 busy           Send one telegram.
3 busy busy ok
2 Agra
```

3 koshishein aur do busy signal, to teesri koshish safal hoti hai, isliye pehli line mein 3 koshishein dikhti hain. Agli call ko ek aur chahiye.

## Samasya samjho

- `times` saari koshishein ginta hai, pehli ke baad wale retries nahi.
- Stacked layers mein bahar wali layer ki ek koshish neeche wali layer ka poora run hai, nayi koshishon ke saath.

> **Note:** jo error layer se match nahi karti wo usse paar ho jaati hai, par upar wali layer use pakad sakti hai.

## Hal tak pahuncho

### Example 1: do layers ek ke upar ek

Bahar `retry(2, on=LineDown)`, andar `retry(2, on=LineBusy)`, script `down ok`. Pehli koshish `LineDown` raise karti hai. Andar wali layer match nahi karti, isliye error turant bahar aati hai. Bahar wali match karti hai aur andar wali layer phir chalati hai; 2 asli koshishon ke baad safalta.

**Kyun ye example?** kaun si layer retry karegi ye error par depend karta hai, nazdeeki par nahi.

### Brute force

Layers ki list par recursive function bina decorator ke wahi kar sakta hai. Ek program ke liye theek hai, par har retry wale function ko wahi jugaad phir chahiye.

### Optimal

`retry(times, on)` sirf arguments rakhta hai aur `decorate` deta hai. `decorate(func)` wrapper deta hai jis par `functools.wraps` laga hai. Wrapper `times` baar loop chalata hai: safal ho to `return func(...)`, aur `except on` ya to phir koshish karta hai ya aakhri koshish par khaali `raise` karta hai taaki wahi error aage jaaye. Loop variable local hai, isliye har call nayi shuru hoti hai.

## Code likho

Input padho, `retry` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total tries) hai aur extra space O(n) hai.

Aam galti: counter `decorate` mein rakhna, jahan wo saari calls ka saajha ho jaata hai.

**Jo ek call ka hai wo wrapper ke andar rakho.**
