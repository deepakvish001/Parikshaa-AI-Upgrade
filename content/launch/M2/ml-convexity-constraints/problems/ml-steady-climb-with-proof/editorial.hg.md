## Samasya

**Sabse sasti heights nikalo jo har rise rakhti hain, aur har niyam ki price.**

```text
Input             Output
1                 1.000000000 2.000000000 3.000000000 9.000000000
4                 0.000000000 3.000000000 0.000000000
1.0 5.0 2.0 9.0
1.0 1.0 3.0 1.0
1.0 1.0 1.0
```

Rises hatane par row 1, 4, 0, 6 hai. Steps 1 aur 2 girte hain, isliye wo (4 + 3 · 0) / 4 = 1 par milte hain. Ye 1 se neeche nahi hai, isliye sab theek hai. Rises wapas jodne par heights 1, 2, 3, 9 hain.

## Samasya samjho

- Ek block ke steps ke beech maanga hua rise theek utna hi hota hai.
- Price us cost ki hai jisme aadha wala factor laga hai.
- Do blocks ke beech price 0 hai, chahe dono ki height barabar ho.

> **Note:** Prices hi saboot hain. Heights niyam maanti hain, prices negative nahi, jahan jagah hai wahan 0, aur sab taakatein kat jaati hain: isse sasti seedhi nahi hai.

## Hal tak pahuncho

### Example 1: teen steps

y = 2, 5, 1, sab weights 1, rises 0. Pehle do theek hain. Phir 1, 5 se neeche hai: dono 3 par judte hain. Pichhla block 2 hai, jo 3 se neeche hai, isliye ruk jaate hain. x = 2, 3, 3. y - x ka running sum 0, 2, 0 hai, isliye prices 0 aur 2 hain.

**Kyun ye example?** Ek jod aur ek baar peeche dekhna poora loop dikha deta hai.

### Brute force

Step `i` ke liye sab starts par sabse bada aur sab ends par sabse chhota, us hisse ka weighted mean lo. Ye sahi hai par har hisse aur har step ke liye mean chahiye. 25,000 steps par sirf hisse hi 300 million hain, jo bahut zyada hai.

### Optimal

Har step se uske pehle ke rises ghata do. Cost wahi rehti hai aur niyam ban jaata hai "kabhi mat giro". Do padosi girte hain to sabse achhi row unhe ek height deti hai, isliye wo weighted mean aur kul weight wala ek block ban jaate hain. Neecha mean ab pichhle block ke saath niyam tod sakta hai, isliye peeche ki taraf jodte jao. Har step zyada se zyada ek baar judta hai, isliye time linear hai. Prices ke liye step `i` ka slope 0 rakho: `w (x - y) + p[i] - p[i - 1] = 0`. Yaani `p[i]`, `i` tak `w (y - x)` ka jod hai.

## Code likho

Input padho, `fix_stairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Ek baar jodkar aage badh jaana. Naya mean neeche hota hai, isliye pichhle blocks phir se jaanchne padte hain.

**Rises hatao, jo gire use jodo, aur prices running sum se padh lo.**
