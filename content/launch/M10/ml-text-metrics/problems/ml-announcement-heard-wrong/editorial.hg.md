## Samasya

**Sune hue sentences ke poore set ke liye ek word error rate aur ek character error rate do.**

```text
Input                Output
1                    0.500000 0.240000
2
train five is late
train nine late
on time
on tie
```

Do sentences mein 4 aur 2 words par 2 aur 1 galtiyan hain, isliye WER 3/6 hai. Characters mein 18 aur 7 par 5 aur 1 galtiyan hain, isliye CER 6/25 hai.

## Samasya samjho

- Galtiyan poore set par judti hain, reference ki lambaiyan bhi; divide ek hi baar hota hai.
- Neeche hamesha reference ki lambai aati hai, heard sentence ki kabhi nahi.
- CER mein words ke beech ka space bhi ek character gina jaata hai.

> **Note:** Rate 1 se upar ja sakta hai, kyunki phone aise kai words likh sakta hai jo kisi ne bole hi nahi.

## Hal tak pahuncho

### Example 1: chai wale ki awaaz

Reference `hot tea here`, heard `hot tea is here now`. `hot` aur `tea` rakho, `is` jodo, `here` rakho, `now` jodo: 3 words par 2 galtiyan, 0.667.

**Kyun ye example?** `here` ek jagah khisak jaata hai, isliye jagah se jagah milane par 2 nahi, 3 galtiyan dikhti.

### Brute force

Definition par chalo: jagahon ki har jodi par teeno steps aazmao. Dekhi hui jodiyan yaad na rakho to kaam lambai ke saath 3 ki power jaisa badhta hai.

### Optimal

Cell (i, j) pehle i aur pehle j items ki distance hai. Wo upar wali cell plus 1, baayein wali cell plus 1, aur diagonal cell plus 0 ya 1 mein se sabse chhoti hai. Har cell ek hi baar banti hai, aur sirf pichhli row chahiye. Yahi function words aur characters dono ke kaam aata hai.

## Code likho

Input padho, `error_rates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · L^2) hai aur extra space O(L) hai.

Aam galti: Alag alag rates ka mean lena. Tab ek word ke sentence ki ek galti das words ke sentence ki das galtiyon jitni bhaari ho jaati hai.

**Saari galtiyan jodo, saare references ki lambai jodo, aur sirf ek baar divide karo.**
