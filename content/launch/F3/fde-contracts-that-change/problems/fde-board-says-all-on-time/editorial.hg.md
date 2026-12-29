## Samasya

**Board ko sikhao ki time par wale wagon aur bina khabar wale wagon mein farak kare.**

```text
Input
1
[{"no": "BX-1", "late_min": 5, "tonnes": 58}, {"no": "BX-2", "late_min": 40, "tonnes": 60}, {"no": "BX-3", "late_min": 15, "tonnes": 59}]

Output
{"average": 20, "late": 1, "not_told": 0, "on_time": 2, "tonnes": 177}
```

Sample 1 mein sab kuch pata hai, isliye kharab program bhi sahi dikhata hai. Isi wajah se mahino tak kisi ne dhyaan nahi diya.

## Samasya samjho

- Feed mein `0` ka matlab hai time par, ya khaali. Missing naam aur `null` dono ka matlab hai "pata nahi".
- Average sirf un delay ka hai jo pata hain.
- Ek bhi load pata na ho to total asli total nahi hai, isliye board dash dikhata hai.

> **Note:** Achha board tab laal bhi hota hai jab `not_told` ek hisse se upar jaaye, jaise wagon ka paanchva hissa.

## Hal tak pahuncho

### Example 1: teen wagon, jisme do chup hain

Ek wagon 30 minute late hai, do kuch nahi bolte. Purana program list banata hai 30, 0, 0: do time par, average 10. Theek kiya hua program list banata hai 30: time par koi nahi, ek late, do not told, average 30.

**Kyun ye example?** Ek hi feed se ek tasalli wali tasveer banti hai aur ek sachchi.

### Brute force

Ek ek wagon dekho aur har dabbe ka ek counter rakho. Har value ko use karne se pehle "pata hai" ya "pata nahi" mein daalo, aur average haath se round karo.

### Optimal

`None` ke test se pata wale delay ki list aur pata wale load ki list banao. Tab `not_told` do lambaiyon ka farak hai, average chhoti lambai use karta hai, aur total tabhi sahi hai jab dono lambaiyan barabar hon.

## Code likho

Input padho, `board` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(w) per moment hai aur extra space O(w) hai.

Aam galti: `if w.get("late_min")` se theek karna. Isse chup wagon hat jaate hain, par har wo wagon bhi jo theek time par hai.

**Default bhi ek daava hai: 0 tabhi likho jab kisi ne 0 bataya ho.**
