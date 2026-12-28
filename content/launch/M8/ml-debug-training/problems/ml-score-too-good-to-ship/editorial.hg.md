## Samasya

**Cross-validation theek karo taaki wo wahi error bataye jo poori recipe ka un hostels par hoga jinhe kisi ne nahi dekha.**

```text
Input         Output
1             4.66666667
6 1 2 1 3
0 0 0 1 1 1
1 2
2 4
3 6
4 7
5 9
6 11
```

Har aadha hissa doosre aadhe se guess hota hai, slope 2 ki jagah 1 ke saath. Chhe galtiyon 3, 2, 1, 1, 2, 3 ka mean square 28 / 6 hai.

## Samasya samjho

- Folds alag alag size ke ho sakte hain; mean rows par hai, folds par nahi.
- Unseen row known rows ke numbers se scale hoti hai.

> **Note:** Scaling se thoda leak hota hai, columns ke chunaav se bahut, kyunki wo khud jawaabon ko dekhta hai.

## Hal tak pahuncho

### Example 1: ek lucky column

200 random columns aur 20 rows lo. Ittefaaq se koi column saari 20 maatraaon ke saath achha chalta hai. Saari rows se chuna to wo chhupi rows par bhi fit hota hai, aur jaanch khush hai. 16 rows se chuna to wo un 16 par fit hota hai aur baaki 4 par fail, jaise bahar bhi hoga.

**Kyun ye example?** Yahan kisi column ka koi asli faayda nahi, isliye imaandaar jaanch ko khush nahi hona chahiye.

### Brute force

Har fold ke liye wahi recipe seedhe sums aur elimination se. Kaam milta julta hai, par plain Python mein har kadam dheema hai.

### Optimal

Likho ki har number kin rows se bana. Fit known rows se hota hai, par means, spreads aur correlations loop se pehle saari rows se bane the. Unhe andar le jao: har fold ke liye known rows se scale karo, known rows se chuno, fit karo, aur tabhi unseen rows ko chhuo.

## Code likho

Input padho, `cv_error` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k · n · d + k · keep^3) hai aur extra space O(n · d) hai.

Aam galti: Columns ka chunaav andar le jaana aur scaling bahar chhod dena, kyunki wo "`y` ko nahi dekhti". Guess ab bhi unseen rows ke saath badalte hain.

**Jo bhi data se seekhta hai wo model ka hissa hai aur har fold mein naye sire se seekha jaana chahiye.**
