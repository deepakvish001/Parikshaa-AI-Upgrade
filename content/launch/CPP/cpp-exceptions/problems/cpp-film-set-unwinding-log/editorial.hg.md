## Samasya

**Kaunsi classes set karne aur strike karne ka sahi log print karti hain, chahe take kaise bhi fail ho?**

```text
Input             Output
2                 take 1
lamp cam coat 0   set lamp
fan lens cape 5   set cam
                  set coat
                  ready
                  action
                  cut
                  wrap
                  strike coat
                  strike cam
                  strike lamp
                  take 2
                  set fan
                  set lens
                  set cape
                  ready
                  action
                  wrap
                  strike cape
                  strike lens
                  strike fan
                  stop rain
```

Take 1 teen cheezein set karti hai, shoot karti hai, wrap karke ulte order mein strike karti hai. Take 2 `action` tak waisi hi hai; phir rain block se bahar nikalti hai, raaste mein set destroy hota hai, aur uske baad `catch` `stop rain` print karta hai.

## Samasya samjho

- Broken gear kabhi `set` print nahi karta, isliye `strike` bhi nahi.
- `wrap` us `FilmSet` ka hai jiska constructor poora hua.

> **Note:** failed check constructor ke andar hota hai, isliye `wrap` nahi aata.

## Hal tak pahuncho

### Example 1: broken costume

`drum`, `boom`, `robe` lo aur `fail = 3`. Pehla member `set drum` print karta hai, doosra `set boom`. Teesra `robe broke` print karke throw karta hai. Do bane hue members destroy hote hain, naya pehle: `strike boom`, `strike drum`. `~FilmSet` nahi chalta. Handler `stop robe` print karta hai.

**Kyun ye example?** ye dikhata hai ki C++ aadhe bane object ko khud saaf karta hai.

### Brute force

Har `fail` value ke liye ek branch likho aur saari strike lines haath se print karo. Teen cheezon ke liye chal jaata hai, par har naya gear ek branch badhata hai, aur ek bhooli line se gear zameen par reh jaata hai.

### Optimal

Teeno `Gear` objects ko members banao, set karne ke order mein declare karo. Language unhe usi order mein banati hai aur ulte order mein destroy karti hai. Construction ke beech kuch bhi throw ho to sirf bane hue members destroy hote hain. `wrap` ko `~FilmSet` mein print karo, jo members ke destroy hone se pehle chalta hai. `Gear` copy nahi ho sakta, isliye koi line do baar nahi aati.

## Code likho

Ek `FilmSet` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t) hai aur extra space O(1) hai.

Aam galti: `Gear` ke raw pointers rakhna aur `~FilmSet` mein delete karna, jo constructor ke throw karne par chalta hi nahi.

**Har resource ek member object ko do, to throw karne wala constructor khud safai kar deta hai.**
