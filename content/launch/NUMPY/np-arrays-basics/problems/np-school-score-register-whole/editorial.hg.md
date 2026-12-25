## Samasya

**Float scores ka fraction kaat kar whole marks kaise banaoge, negative scores ke saath bhi?**

```text
Input      Output
2          10 12 7
3          1.25
40 51 30   2 -2
2          -0.25
8 -9
```

Pehle scores `10`, `12.75` aur `7.5` hain. Kaatne par `10`, `12` aur `7` milte hain, yaani `0.75` aur `0.5` gaye, kul `1.25`. Doosre case mein `-2.25` banta hai `-2`, aur `-2.25 - (-2)` hai `-0.25`.

## Samasya samjho

- `q / 4` `float64` mein exact hai, isliye koi chhoti galti nahi aati.
- Kate hue hisse ka total negative ho sakta hai.

> **Note:** score zero se neeche ho to kaatna aur round down karna alag hain.

## Hal tak pahuncho

### Example 1: zero ke upar aur neeche ke students

Scores `3.75`, `-3.75` aur `0.5` lo. Cast `3`, `-3` aur `0` deta hai. Difference `0.75`, `-0.75` aur `0.5` hain, isliye total `0.50` hai. Round down karte to doosra mark `-4` hota, aur nearest round karte to pehla `4` ban jaata.

**Kyun ye example?** ek positive, ek negative aur ek half teeno rules ko saath dikhate hain.

### Brute force

Quarters par loop chalao, size ka whole part integer division se lo aur sign wapas lagao. Ye chalta hai, par sign sambhalne mein galti aasaan hai.

### Optimal

`astype` method doosre dtype wali array ki copy deta hai. `float64` se `int64` par fraction hata diya jaata hai, jo dono sign ki value ko zero ki taraf le jaata hai. Yahi school ka rule hai, isliye ek call kaafi hai. Original array mein `float64` values bani rehti hain, jo kata hua hissa nikaalne ke liye chahiye.

## Code likho

Input padho, `register_marks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: `np.floor` lagana, jo `-2.25` ko `-3` bhejta hai, ya `np.rint`, jo `7.75` ko `8` kar deta hai. Kai scores par dono cast jaisa hi jawab dete hain, isliye fark aasaani se chhup jaata hai.

**Integer cast zero ki taraf kaat-ta hai; round nahi karta.**
