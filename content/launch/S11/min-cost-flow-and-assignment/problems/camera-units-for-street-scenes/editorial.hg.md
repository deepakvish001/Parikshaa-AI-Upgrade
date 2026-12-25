## Samasya

**Kitni bhi camera units se har scene shoot karo, hire aur chalne ka kharch sabse kam rakhte hue.**

```text
Input    Output
4 10     22
1 3 0
2 4 8
5 7 1
9 10 9
```

Scene 3 scene 1 ke baad aa sakta hai aur scene 4 scene 2 ke baad, dono me 1 metre ki walk. To do units, hire ke 20 aur chalne ke 2.

## Samasya samjho

- Unit scenes ki ek chain hai, jisme har scene pichhle se reach ho sakta hai.
- Chain ke pehle scene ka kharch h hai, aur baad wale har scene ka kharch utne metre jitna chalna pada.
- Koi scene apne ya apne se pehle wale ke baad nahi aa sakta, to chains loop nahi banati.

> **Note:** Units chunna sochne me mushkil hai. Har scene se theek pehle kya aata hai, ye chunna aasaan hai.

## Hal tak pahuncho

### Example 1: ek lubhaavni paas wali unit

Scenes A aur B time 0 par lo, metre 0 aur 10 par. Scene C baad me metre 9 par aur D aur baad me metre 10 par. C agar B wali unit le to 1 metre chalta hai aur D, C se 1 metre. A se alag walk 9 ki padti. Plan ko saare scenes ek saath dekhne padte hain.

**Kyun ye example?** Jo unit ek scene me lagi wo doosre ke liye free nahi, isliye choices judi hui hain.

### Brute force

Scenes ko start time se lo aur har scene ke liye har pahunch sakne wali unit try karo, ya nayi unit. 80 scenes se bahut pehle plans ki ginti phat jaati hai.

### Optimal

Har scene ka theek ek predecessor hai: nayi unit, ya koi purana scene jise koi aur use na kare. Har scene ki ek row aur 2n columns wali table banao. Column i ka matlab "scene i ke baad", cost metres ke barabar, ya bahut badi agar time par na pahunche. Baaki n columns ka matlab "nayi unit", cost h. Sabse sasta assignment jawab hai, kyunki har assignment chains ka set hai.

## Code likho

Input padho, `cheapestShoot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:camera-units-for-street-scenes-run]]

Time complexity O(n³) hai aur extra space O(n²) hai.

Aam galti: sirf ye check karna ki pehla scene khatam ho gaya, aur chalne ke minute bhool jaana.

**Time order ko cover karne wali chains predecessor ka assignment ban jaati hain.**
