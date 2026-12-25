## Samasya

**Di gayi city ka teen line wala mausam board print karo.**

```text
Input        Output
Pune 31 60   == Pune ==
             Temp: 31 C
             Humidity: 60%
```

City Pune hai, to line 1 `== Pune ==` hai. Temperature 31 line 2 me aur humidity 60 line 3 me jaati hai.

## Samasya samjho

- `city` ek shabd hai.
- `temp` ke baad ek space aur letter `C` aata hai.
- `hum` ke turant baad `%` aata hai.

> **Note:** Dono taraf ke `==` aur city ke beech ek ek space hai.

## Hal tak pahuncho

### Example 1: ek pahadi shehar

Ooty, temperature 14 aur humidity 82 ke liye board `== Ooty ==`, phir `Temp: 14 C`, phir `Humidity: 82%` dikhata hai. Sirf teen values badli.

**Kyun ye example?** Isse dikhta hai ki labels same rehte hain aur values andar aati hain.

### Brute force

Har line ko chhoti strings jodkar tukdon me bana sakte ho. Wo sahi hai, par seedha line print karne se lamba hai.

### Optimal

Sample dekho aur jo kabhi nahi badalta use pehchano. Wo text bilkul waise likho. Khaali jagah me `city`, `temp` aur `hum` rakho. Python me `print` ka comma space lagata hai, isliye humidity aur `%` ko `+` se jodo.

## Code likho

Input padho, `print` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:weather-board-city-three-lines-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: `60 %` print karna, sign se pehle space ke saath.

**Fixed text copy hota hai, values rakhi jaati hain, aur har space ginta hai.**
