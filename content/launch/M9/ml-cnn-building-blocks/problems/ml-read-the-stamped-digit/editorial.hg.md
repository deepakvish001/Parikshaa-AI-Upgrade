## Samasya

**Noise wale digit ko padhna seekho jo kahin bhi ho sakta hai, aur kam se kam 80 percent unseen digits judge jaise batao.**

```text
Input                                                                Output
2 8 8 20 4                                                           1
1 0000000000000000000000000009000000990000000900000009000000999000   1
1 0000000000000900000099000000090000000900000099900000000000000000   0
1 0009000000990000000900000009000000999000000000000000000000000000   0
1 0900000099000000090000000900000099900000000000000000000000000000
1 0000009000000990000000900000009000000999000000000000000000000000
0 0009990000090900000909000009090000099900000000000000000000000000
0 0000000000099900000909000009090000090900000999000000000000000000
1 0000090000009900000009000000090000009990000000000000000000000000
1 0000000000009000000990000000900000009000000999000000000000000000
0 0000000000000000000000000000999000009090000090900000909000009990
0 0000000000999000009090000090900000909000009990000000000000000000
1 0000000000000090000009900000009000000090000009990000000000000000
0 0000000000099900000909000009090000090900000999000000000000000000
0 0000000000000000999000009090000090900000909000009990000000000000
1 0000000000000000000000000000090000009900000009000000090000009990
1 0090000009900000009000000090000009990000000000000000000000000000
0 0000000000000000999000009090000090900000909000009990000000000000
0 0000000000000000000009990000090900000909000009090000099900000000
0 0000000000000000000000000000999000009090000090900000909000009990
0 0000000000999000009090000090900000909000009990000000000000000000
0000000000000000000000000000090000009900000009000000090000009990
0000900000099000000090000000900000099900000000000000000000000000
0000000000000000000000000009990000090900000909000009090000099900
0000000000000000000099900000909000009090000090900000999000000000
```

8 ki rows mein likho to sample 1 ka har unseen scan ek saaf ring (0) ya pair wali ek line (1) dikhata hai, bas nayi jagah par.

## Samasya samjho

- Paanch mein se chaar kaafi hain; reference noise wale scans mein lagbhag 95 percent sahi digits batata hai.
- Known scans mein har digit sirf kuch jagahon par hai, isliye jagah se farq nahi padna chahiye.
- Fixed seed se har run mein wahi jawab aata hai.

> **Note:** Yahan baat zyada layers ki nahi hai. Poore map par aakhri pool na ho, to dense layer phir se har jagah ko alag alag seekhegi.

## Hal tak pahuncho

### Example 1: ek scan ke sizes

9 by 9 ka scan lo aur 2 pixels ka khaali border lagao: 13 by 13. 3 by 3 conv ke baad 11 by 11, 2 ke pool ke baad 5 by 5, agle conv ke baad 3 by 3. Aakhri pool saari 9 jagah leta hai aur har channel ka ek number bachta hai.

**Kyun ye example?** Border se kinare ka digit bhi utna hi poora dikhta hai jitna beech ka.

### Brute force

Sabse kaala 5 by 3 tukda kaato aur average tukdon se milao. Ye tez hai, par ise stamp ka size chahiye, jo asli photos kabhi nahi batati.

### Optimal

Chhote random kernels se shuru karo. Har step mein lagbhag 24 scans lo, unhe forward chalao, aur softmax minus sahi digit banao. Dense layer ise apne 24 numbers tak peeche bhejti hai, `pool_back` jeetne wali jagahon tak, ReLU jahan band tha wahan rok deta hai, aur `conv_back` kernels ke gradients deta hai. Adam ke lagbhag 200 steps, jinme rate lagbhag zero tak girta hai, karib ek second lete hain.

## Code likho

Input padho, `read_stamps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps · batch · H W) hai aur extra space O(batch · H W) hai.

Aam galti: Zero se shuru karna. Tab ReLU har jagah band rehta hai, kernels tak koi gradient nahi pahunchta, aur network sabke liye ek hi digit bolta hai.

**Kernels baanto, phir jagah bhool jao: isi se CNN ko itne kam examples chahiye.**
