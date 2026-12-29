## Samasya

**Tay karo ki ek jawab dena hai, dono jawab saath dikhane hain, ya ek achha question poochhna hai.**

```text
Input
1
{"student": {"campus": "city", "course": "law", "level": "pg"}, "claims": [{"source": 1, "office": "exam office", "only": {}, "fee": 200}, {"source": 2, "office": "exam office", "only": {"level": "phd"}, "fee": 0}, {"source": 3, "office": "college", "only": {}, "fee": 500}]}

Output
{"fees": [200], "sources": [1]}
```

Source 2 PhD students ke liye hai, source 3 kamzor office ka. Sirf Rs 200 bachta hai.

## Samasya samjho

- Fees milayi jaati hain, sources nahi: do rules wahi baat kahen to poochhne ko kuch nahi.
- "Aisi value jo kisi claim mein nahi" ek asli student hai: jis tak sirf general rule pahunchta hai.
- Result mein kai fees hona fail hona nahi hai. Student dono dekhta hai aur office le ja sakta hai.

> **Note:** Offices ka kram university ka faisla hai. Unse likhit mein lo; model ko andaaza mat lagane do.

## Hal tak pahuncho

### Example 1: fee jo campus aur level dono par tiki hai

Sab 200 dete hain, north campus ke PhD students 0. Level anjaan, campus north: 0 ya 200, isliye level poochho. Level anjaan, campus city: hamesha 200, isliye bata do.

**Kyun ye example?** Wahi anjaan baat ek student ke liye farak daalti hai aur agle ke liye nahi.

### Brute force

Saare mumkin students likho, zyada se zyada 5 × 5 × 5. Har claim ke liye wo fit claim dhoondho jo use harata hai. Phir students ka har wo joda milao jo ek baat mein alag hai, yaani kuch hazaar jode.

### Optimal

Ek chhote function mein poore student ki fee tay karo: fit, sabse mazboot office, sabse sateek. Use har combination ke liye bulao aur fees ko teen baaton ke saath rakho. Har anjaan baat ke liye kram se har student ko uske judwa se milao jiske paas us baat ki pehli value hai.

## Code likho

Input padho, `settle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(v³ · c) per case, v the values of a fact, at most 5 hai aur extra space O(v³) hai.

Aam galti: `None` ko "aam student" maan lena. Tab helper PhD student ko wo fee batata hai jo uske liye hai hi nahi.

**Tabhi poochho jab jawab us par tika ho, aur do offices ki asehmati kabhi mat chhupao.**
