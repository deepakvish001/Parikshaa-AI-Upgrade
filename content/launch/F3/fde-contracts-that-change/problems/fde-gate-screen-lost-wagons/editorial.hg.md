## Samasya

**Har field ko naye naam se padho, aur purane naam se tabhi jab naya kuch na bataye.**

```text
Input                                                                         Output
2                                                                             {"late": 45, "loaded": true, "old": ["delay_min", "loaded", "wagon"], "wagon": "BX-41207"}
{"wagon": "BX-41207", "delay_min": 45, "loaded": true}                        {"late": 10, "loaded": true, "old": [], "wagon": "BX-41208"}
{"wagon_no": "BX-41208", "late_min": 10, "is_loaded": true, "zone": "east"}
```

Sample 1 mein pehle record mein sirf purane naam hain, isliye teen purane naam list hote hain. Doosre mein sirf naye naam hain, isliye `old` khaali hai.

## Samasya samjho

- "Nahi hai" ke do matlab hain: naam hi missing hai, ya uski value `null` hai.
- `0` minute aur `false` jawab hain, khaali jagah nahi.
- `old` plant ko batata hai ki feed ka kitna hissa abhi purane naam bhejta hai.

> **Note:** Jab `old` har zone mein kuch hafte khaali rahe, tab purane naam padhne wala code hataya ja sakta hai.

## Hal tak pahuncho

### Example 1: time par pahuncha wagon, us zone mein jo dono naam bhejta hai

Record mein `late_min` 0 aur `delay_min` 20 hai. Naya naam 0 deta hai. Ye `None` nahi hai, isliye late 0 hai aur `delay_min` padha hi nahi jaata. `late_min` `null` hota to jawab 20 hota, aur `delay_min` `old` mein jaata.

**Kyun ye example?** Zero wahi value hai jis par laaparwah check toot jaata hai.

### Brute force

Pehle record se saare `null` hata do. Phir bas itna dekhna kaafi hai ki naam record mein hai ya nahi: naya naam, warna purana, warna kuch nahi.

### Optimal

Naamon ki jodiyan ek chhoti table mein rakho aur us par ek loop chalao. Har naya naam ek baar dekha jaata hai, aur zaroorat ho to purana ek baar aur. Agla naam badla to table mein bas ek line judegi.

## Code likho

Input padho, `read_wagon` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per record hai aur extra space O(1) hai.

Aam galti: `record.get("late_min") or record.get("delay_min")` likhna. Dikhta saaf hai, par time par pahunche har wagon ko purani value milti hai, ya kuch bhi nahi.

**Jab 0 aur false asli jawab hon, to `is None` poocho, "khaali hai kya" nahi.**
