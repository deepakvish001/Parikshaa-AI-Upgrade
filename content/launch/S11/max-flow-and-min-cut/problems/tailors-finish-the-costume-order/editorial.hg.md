## Samasya

**Wo sabse pehla minute batao jab tak har type ke saare pieces ban sakein.**

```text
Input    Output
2 2      6
3 2
0 2 10
0 3 11
```

Minute 6 par pehla tailor 3 pieces aur doosra 2 pieces bana sakta hai. Type 2 doosre tailor ke dono pieces leta hai, aur type 1 pehle ke 3. Minute 5 par doosra tailor sirf 1 piece banata hai, to type 2 kam padta hai.

## Samasya samjho

- Tailor ka time uske saare types me batta hai.
- Jo tailor khatam hone ke minute ke baad aata hai, wo kuch nahi banata.
- Jis type ko koi nahi jaanta, uske liye -1.

> **Note:** Jawab 32 bits se bada ho sakta hai.

## Hal tak pahuncho

### Example 1: ek tailor jise rare type ke liye khaali rehna chahiye

Do types ko 4-4 pieces chahiye. Dono tailors ek piece me 1 minute lete hain; pehla dono types jaanta hai aur doosra sirf type 1. Minute 4 par pehla type 2 ke 4 pieces banata hai aur doosra type 1 ke 4. Agar pehla type 1 par lag jaata, to doosra tailor bekaar reh jaata.

**Kyun ye example?** Isse dikhta hai ki ek-ek piece baantna rare type ko rok sakta hai. Flow pieces ko tailors ke beech khiska sakta hai.

### Brute force

Har minute baari baari try karo. Jawab karib 4 · 10^10 ho sakta hai, to ye kabhi khatam nahi hota.

### Optimal

Agar T minutes me sab ban jaata hai, to zyada me bhi banega, isliye T par binary search. Tay T par tailor i zyada se zyada (T - ready[i]) / per[i] pieces banata hai. Source se har tailor ko itni capacity do, tailor se uske types tak edge, aur har type se sink tak uski demand. Minute tab chalta hai jab maximum flow total demand ke barabar ho. Search ka upar wala sira wo time hai jo ek akele tailor ko sab banane me lagta.

## Code likho

Input padho, `earliestMinute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailors-finish-the-costume-ord-run]]

Time complexity O(log T · max flow) hai aur extra space O(k · w) hai.

Aam galti: tailor ki limit uske har type ko alag se de dena. Tab wo kai guna kaam kar leta hai.

**Time guess karo, phir batwaara flow se check karo.**
