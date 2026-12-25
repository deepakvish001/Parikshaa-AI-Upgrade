## Samasya

**W gram ke n dibbe aise bharo ki har dibbe me zyada se zyada 2 kism ki barfi ho.**

```text
Input    Output
3 10     3 8 2
4 18 8   1 4 2
         2 10 2
```

Dono halki kismein bhaari kism se bhari jaati hain, aur jo bachta hai wo theek ek dibba hai.

## Samasya samjho

- Kul wazan theek `n · W` hai, to kuch nahi bachta.
- Line `p x q` ka matlab `p` ke `x` gram aur baaki `q` ke.
- Ek kism kai dibbon me aa sakti hai.

> **Note:** Average W hai, to kisi kism ke paas W ya kam hai aur, sab barabar na hon to, kisi ke paas zyada.

## Hal tak pahuncho

### Example 1: bhaari kism jo halki ho jaati hai

W = 10 aur wazan 2, 2, 26 lo. Dibba 1: kism 2 ke 2 aur kism 3 ke 8, bache 18. Dibba 2: kism 1 ke 2 aur kism 3 ke 8, bache 10. Dibba 3: kism 3 ke 10.

**Kyun ye example?** Bhaari kism do baar bharti hai aur aakhir me theek ek dibba ban jaati hai.

### Brute force

Har dibbe ke liye saari kismon me sabse chhota aur bada bacha wazan dhoondho. Sahi hai par n^2 steps lagte hain, 40000 ke liye bahut slow.

### Optimal

Do stack rakho: W tak wali kismein aur usse zyada wali. Har dibbe ke liye ek chhoti kism nikalo, poori daalo, aur baaki upar wali badi kism se lo. Wo badi kism W ya kam par aaye to chhote stack me bhejo. Chhoti kism na ho to badi se poora dibba bharo. Har dibba ek kism khatam karta hai ya badi ko ghataata hai, to kismein bache dibbon se zyada kabhi nahi hotin.

## Code likho

Input padho, `packBoxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:barfi-boxes-two-flavours-each-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ek baar sort karke bhaari kism ko ghatne ke baad halki taraf na bhejna.

**Jab average tay ho, to usse neeche wale ko upar wale ke saath jodo aur average wahi rakho.**
