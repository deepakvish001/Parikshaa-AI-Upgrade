## Samasya

**Har ride ke liye gino ki `a` aur `b` ki baari baari me kitne signals check hote hain.**

```text
Input             Output
8 4               6
1 2 1 1 2 3 1 2   5
1 8 1 2           3
1 8 2 1           2
2 5 2 1
4 8 3 1
```

Ride 1 me do companies ke signals 1, 2, 1, 1, 2, 1, 2 milte hain. Teesra aur chautha ek hi company ke hain, to 7 me se 6 check hote hain.

## Samasya samjho

- Sirf `a` aur `b` ke signals maayne rakhte hain.
- Ride `a` se shuru hoti hai, chahe `b` ka signal pehle aaye.
- Ek hi pair kai alag `l` aur `r` ke saath poocha ja sakta hai.

> **Note:** Ek jaise padosi ko runs me jodo. Har run ka ek signal check hota hai, par pehla run `b` ka ho to wo chhoot jaata hai.

## Hal tak pahuncho

### Example 1: ek kam signals wali company

Company 5 places 4 aur 9 par hai, aur company 7 places 1, 2, 6 aur 8 par. Ride 1 se 10 me place 4 se pehle 7 hai, 4 aur 9 ke beech 7 hai, aur 9 ke baad nahi. Runs hain 7, 5, 7, 5. 5 se shuru ho to 3 signals check hote hain, 7 se shuru ho to 4.

**Kyun ye example?** Do places kaafi the, jabki doosri company ke signals zyada hain.

### Brute force

Har signal ke paas se jao: ek billion steps tak.

### Optimal

Kam signals wali company ki positions par chalo. Har ek ke liye binary search batata hai ki doosri company ke kitne signals usse pehle hain. Agar do padosiyon ke beech ye ginti badhe, to us gap me ek run hai. Aise gaps ki prefix ginti rakho, phir har ride ko sirf apne do sire chahiye. Ye har alag pair ke liye ek baar karo. `S` se zyada signals wali companies `n / S` se zyada nahi hain, isliye chhoti lists ka jod karib `n · sqrt(2q)` hai.

## Code likho

Input padho, `signalsChecked` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:inspector-two-makers-in-turn-run]]

Time complexity O(n · sqrt(q) · log n) hai aur extra space O(n + q) hai.

Aam galti: ek hi pair ki har ride ke liye list par dobara chalna.

**Chhoti side, har pair par ek baar, aur square root apne aap aa jaata hai.**
