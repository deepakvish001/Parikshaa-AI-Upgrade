## Samasya

**Wo starts batao jahan har jaani pulse value plus ek saanjha shift reading ke barabar ho.**

```text
Input         Output
6 3           2
5 7 9 4 6 8   1 4
3 0 7
```

Sirf start 1 aur 4 par dono jaani jagahon ko ek hi shift chahiye.

## Samasya samjho

- Khoi hui value apni reading par koi shart nahi lagati.
- Shift `c` har start ke liye dobara chuna jaata hai aur negative bhi ho sakta hai.
- Ek hi jaani value ho to har start match hota hai.

> **Note:** Khoi hui values ki wajah se padosi differences milana ya prefix function lagana kaam nahi karta.

## Hal tak pahuncho

### Example 1: hole wali pulse

Readings 6, 8, 3, 5 aur pulse 1, 3 lo. Start 1 par differences 5 aur 5 hain, match. Start 2 par 7 aur 0 hain, match nahi. Start 3 par 2 aur 2 hain, match.

**Kyun ye example?** Isse dikhta hai ki shift har start par badalta hai.

### Brute force

Har start par pehli jaani value se c lo aur sabko compare karo. Ye n guna m steps tak hai, yahan karib 2.5 billion.

### Optimal

Maano w jaani jagahon par 1 aur khoi hui par 0 hai. Ek start ke liye pehli jaani jagah c tay kar deti hai. Pulse tabhi dikhti hai jab w (s - t - c)^2 ka sum 0 ho, kyunki koi term negative nahi. Sum kholne par w ka s ke square ke saath, w t ka s ke saath, aur w ka s ke saath sliding product chahiye, aur teen sum sirf pulse ke. Sliding product ek array ulta karke ek polynomial multiplication hai, jo FFT se hota hai. Saari values chhoti integers hain, isliye rounding sahi rehti hai.

## Code likho

Input padho, `findPulse` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pulse-shape-found-despite-gain-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: differences ko bina square kiye jodna. Tab ulte sign ki galtiyan kat jaati hain.

**Squares "sab barabar" ko ek number bana dete hain jise tez multiplication nikaal sakta hai.**
