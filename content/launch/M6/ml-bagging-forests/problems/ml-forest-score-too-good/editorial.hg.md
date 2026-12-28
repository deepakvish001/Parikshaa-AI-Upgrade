## Samasya

**Ek program theek karo jise har khet ke liye sirf un trees se forest ka score nikaalna tha jinhone usse kabhi nahi seekha.**

```text
Input     Output
1         0.333333 3
3 4 4 2
0 1 1 0
2 0 2 3
0 1 0 2
0 1 0 1
1 1 0 1
0 0 0 0
0 1 1 1
```

Teen kheton ke paas voter hai. Khet 1 sahi hai, khet 2 aur 3 galat, isliye score teen mein se ek hai. Kharab program doosre trees ko vote dene deta hai aur chaar kheton par 0.5 kehta hai.

## Samasya samjho

- Tree ne khet do baar nikaala ho ya ek baar, seekha to usse utna hi maana jaata hai.
- Har khet ke apne alag voters hain.
- Voter nahi to jawab nahi, isliye wo khet share ke dono hisson se bahar jaata hai.

> **Note:** Jitne khet utne hi draws ho, to tree har khet ko lagbhag 0.37 chance se chhodta hai. Yaani har khet ke liye forest ka lagbhag ek tihaai vote deta hai, aur sau trees ho to shayad hi koi khet chhoote.

## Hal tak pahuncho

### Example 1: ek gaon, chaar trees

Tree 1 aur 2 ne khet A se seekha aur 1 kehte hain. Tree 3 aur 4 ne nahi seekha aur 0 aur 0 kehte hain. Sach 1 hai. Sahi tareeke ka jawab 0 hai, jo galat hai. Kharab program tree 1 aur 2 se poochta hai, aur khush hota hai ki sahi nikla.

**Kyun ye example?** Trees ke dono group pakke hain, isliye saaf dikhta hai ki kiske vote gine gaye.

### Brute force

Har khet aur tree ke liye khet ko tree ki list mein dhoondho. Ye sahi hai, par har jodi aur har khoj par Python step lagta hai.

### Optimal

Table `seen` sahi bhara hai: `True` matlab tree ne khet se seekha. Phir ginne wali line wahi vote rakhti hai jahan table `True` hai, aur wahi galat aadha hai. Us line mein table ko ulta karo. Baaki sab theek hai: har class ko trees par gino, bina vote wale khet hatao, aur milao.

## Code likho

Input padho, `honest_score` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T (m + n C)) hai aur extra space O(T n) hai.

Aam galti: Program chal gaya isliye bade score par bharosa kar lena. Jo number naye kheton ke score se bahut upar ho, wo batata hai ki jawab andar leak ho gaya.

**Jisne jawab dekh liya hai, wo jury mein nahi baith sakta.**
