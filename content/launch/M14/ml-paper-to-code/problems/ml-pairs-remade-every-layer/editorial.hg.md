## Samasya

**Har decoder layer mein guesses ko objects ke saath sabse chhoti kul cost par jodo, aur saare scores aur boxes ke liye losses aur unka gradient return karo.**

```text
Input                    Output
1                        0
2 1 2 1                  0 0.69314718 0.50000000 0.87777778
1 5 2 0.5                -0.16666667 0.16666667
1                        9.31604938 -5.00000000 -5.06419753 -7.97530864
0 0.5 0.5 0.4 0.4        1
0 0 0.65 0.45 0.3 0.2    1 0.12692801 0.21000000 0.39794275
0 0 0.15 0.25 0.1 0.3    -0.03973431 0.03973431
0 2 0.95 0.85 0.2 0.2    12.06578160 5.00000000 -5.63328850 7.71767579
2 0 0.55 0.52 0.36 0.5   6.92151626 0.54181725 21.51557495
```

Layer 1 object ko guess 0 se jodti hai, cost 1.7556 par, aur layer 2 guess 1 se. Layer 1 ka box loss 0.5 hai, chaar differences 0.15, 0.05, 0.1 aur 0.2 milkar, aur GIoU loss 1 - 0.1222 hai.

## Samasya samjho

- Cost probability leti hai, loss uska logarithm.
- Har layer saari pictures ke kul weights se aur saare objects ki ginti se bhaag deti hai.
- Box gradient sirf jodi wale guesses ko milta hai, par score gradient har guess ko.

> **Note:** Ek layer mein chhoda gaya guess agli mein liya ja sakta hai. Training ki shuruaat mein aise badlaav bahut hote hain, aur ye ek wajah hai ki is tarah ka detector dheere seekhta hai.

## Hal tak pahuncho

### Example 1: do objects jo ek hi guess chahte hain

Guesses 0, 1, 2 ki cost object A ke liye 1, 2, 9 hai aur object B ke liye 1, 6, 8. B akela ho to guess 0 leta hai. Agar A pehle aakar guess 0 le le to B 6 dega: milkar 7. A guess 1 par aur B guess 0 par ho to sum 2 + 1 = 3. B ke aane par chain "B 0 le, A 1 par jaaye" A ke 1 se 1 + (2 - 1) = 2 zyada leti hai.

**Kyun ye example?** Isse dikhta hai ki jise guess mil chuka use bhi hilne dena padta hai.

### Brute force

Guesses baantne ka har tareeka aazmao. 100 guesses aur 30 objects ke saath tareeke universe ke atoms se zyada hain.

### Optimal

Objects ko ek ek karke jodo. Har naya object "ye guess lo, uska maalik doosra dhoondhe" ke raaston mein shortest path shuru karta hai, aisi prices ke saath jo har kadam ko 0 ya zyada rakhti hain; ye lagbhag M² · Q steps hain. Scores ka gradient `v · (p - target) / sum of v` hai. Box mein L1 signs deta hai. GIoU mein guess ka har edge common area ka hai agar wo andar wala ho, ya baahar wale box ka agar wo baahar wala ho; centre ke liye edges ko jodo, aur size ke liye unke farq ka aadha lo. Softmax ke logarithms ke saath kaam karo taaki bade scores par bhi sab sahi rahe.

## Code likho

Input padho, `decoder_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K S (Q C + M^2 Q)) hai aur extra space O(K S Q C) hai.

Aam galti: Gradient mein baahar wale box ko chhod dena. Jo boxes ek doosre ko chhoote nahi, unme guess ko paas kheenchne wala wahi ek hissa hai.

**Probability se jodo, logarithm se seekho, aur har layer par phir se jodo.**
