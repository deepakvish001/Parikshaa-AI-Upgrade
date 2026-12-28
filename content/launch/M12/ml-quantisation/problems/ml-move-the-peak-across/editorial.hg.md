## Samasya

**Har channel ko do ki power se khiskao taaki sabse badi activation choti guna sabse badi weight choti sabse chhoti ho, aur sabse achhon mein P sabse chhota aur khiskana sabse kam ho.**

```text
Input     Output
1         120.000000000 10.000000000 2
3 2
40 6 10
3 12 5
```

Sirf channel 1 ki activation unchi hai. Chaar guna chhoti hokar wo channel 3 ke barabar aa jaati hai, aur uski weight choti bas usi 12 tak pahunchti hai jo pehle se tha.

## Samasya samjho

- Ek sabse badi choti saari activations par li jaati hai aur ek saare weights par; wo alag channels se aa sakti hain.
- Negative k size ko weights se activations mein le jaata hai.
- P sum se pehle chuna jaata hai: chhota sum bade P ki bharpayi kabhi nahi karta.

> **Note:** Asli tareeka koi bhi real factor leta hai. Do ki powers sirf exponent badalti hain ya poore numbers ko shift karti hain, isliye kuch nahi khota.

## Hal tak pahuncho

### Example 1: do channels, E = 1

a = (8, 2) aur w = (1, 6) lo. Dono k -1 par hon to chotiyan P = 16, Q = 3 hain: 48. 16 ke paar jaane par channel 1 0 par aata hai: P = 8, Q ab bhi 3: 24. 8 ke paar jaane par wo 1 par: P = 4, Q = 3: 12. Ab dono channels 4 par hain, aur channel 1 aage nahi ja sakta. Jawab 12 hai, k = (1, -1) ke saath.

**Kyun ye example?** Q ant tak bilkul nahi badhta, isliye sabse chhota P hi sabse achha hai, aur safar ek limit par rukta hai.

### Brute force

k ke saare combinations try karo. E = 8 par har channel ke 17 choices hain, jo kuch hi channels ke baad namumkin hai.

### Optimal

P par ek tay limit ho to channels ek doosre se azaad hain, aur har ek wo sabse chhota k leta hai jo limit maane, kyunki usse uski weight choti neeche rehti hai. Limit ke roop mein sirf `a / 2^k` values maayne rakhti hain. Unhe bade se chhote kram mein lagao. Ek ke paar jaana uske channel ko ek step upar karta hai, isliye Q running maximum hai, jise barabar values ke har group se pehle padhte hain. `max(a) / 2^E` se neeche ki limits pahunch se bahar hain. Aakhri sabse chhota product lo. Phir har channel ke paas allowed k ki ek range hai, aur 0 ke sabse paas wala sabse sasta hai.

## Code likho

Input padho, `move_peaks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n E log(n E)) hai aur extra space O(n E) hai.

Aam galti: Har channel ko akele balance karna. Shaant channel ko balance nahi chahiye; use bas dono chotiyon ke neeche rehna hai.

**Do judi hui chotiyon mein se ek ko tay kar do, to doosri ek seedha running maximum ban jaati hai.**
