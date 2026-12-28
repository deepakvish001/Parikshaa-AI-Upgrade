## Samasya

**Diye gaye random numbers se weighted rows mein se `k` shuru ke centres draw karo, phir weighted loop chalao.**

```text
Input      Output
1          1 3
4 1 2 10   0 0 1 1
0          0.666667
1          5.000000
4          2 0.533333
6
1 2 1 1
0.25 0.5
```

Row 1 ke paas 5 mein se 2 ghar hain aur wo pehle draw hoti hai. Row 3 usse 5 door hai, isliye uska chance 35 mein se 25 hai, aur nishaan 17.5 usi mein girta hai.

## Samasya samjho

- Weight 0 wali row kabhi draw nahi hoti, sirf row 0 tab jab har chance 0 ho.
- Wo phir bhi centre chunti hai aur baaki ke saath print hoti hai.
- Aakhri round, jisme koi nahi badalta, gina jaata hai.

> **Note:** Har row ko `w` ek jaise ghar samjho. Yahan ka har rule gharon ki lambi list ka purana rule hi hai, bas list likhe bina.

## Hal tak pahuncho

### Example 1: rows 0, 2, 10 jinke weights 1, 4, 1 hain

Row 0 pehla centre hai. Ab chances 0, 4 * 4 = 16 aur 1 * 100 = 100 hain, kul 116. Nishaan 0.1 * 116 = 11.6 row 1 deta hai; nishaan 0.5 * 116 = 58 row 2 deta hai.

**Kyun ye example?** Door ki row zyadatar jeetti hai, jabki uska ek hi ghar hai: distance ka square bahut asar karta hai.

### Brute force

Har row ko `w` baar likho aur purana code chalao. Weight 1000 ki 10,000 rows par ye 10 million rows hain.

### Optimal

`near` rakho, yaani sabse paas ke draw hue centre ki squared distance, aur har naye centre ke saath minimum lo. `w * near` ka running sum draw hui row batata hai. Loop mein har centre ke liye weights aur weighted rows jodo, aur jahan weight 0 se upar ho wahan divide karo.

## Code likho

Input padho, `group_answers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * k * d * limit) hai aur extra space O(n * k * d) hai.

Aam galti: Sirf sabse naye centre ki distance lena. Tab purane centre ke paas ki row door lagti hai aur dobara draw ho jaati hai.

**Weight matlab row ka dohraana, draw mein bhi, mean mein bhi, spread mein bhi.**
