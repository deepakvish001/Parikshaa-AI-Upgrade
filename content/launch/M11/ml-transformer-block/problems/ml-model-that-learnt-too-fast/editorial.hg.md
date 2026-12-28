## Samasya

**Aisa loss theek karo jo abhi padhe shabd par hi inaam deta hai, filler ginta hai aur bade scores par toot jaata hai.**

```text
Input     Output
1         4.035976 2
1 3 3 0
1 2 1
0 4 0
0 0 4
0 4 0
```

Model nakal karta hai, isliye har sahi agle shabd ka score 4 ke saamne 0 hai aur loss 4.035976. Kharab program nakal kiye shabd se milata hai aur lagbhag 0.036 batata hai.

## Samasya samjho

- Jagah `t` shabd `t` ko padh chuki hai, isliye asli sawaal sirf shabd `t + 1` hai.
- `pad` kabhi target nahi hota, aur aakhri jagah ka koi target hai hi nahi.
- Ginti poore batch ki hai, ek chitthi ki nahi.

> **Note:** Bahut jaldi bahut achha loss khud ek bug report hai. Training code mein sabse aam galti yahi hai ki inputs aur targets sahi se saamne nahi rakhe gaye.

## Hal tak pahuncho

### Example 1: ek chhoti chitthi

Shabd 5, 8, pad. Jagah 0 ko 8 batana hai: maan lo chance 0.25, loss 1.386. Jagah 1 ko filler batana padta: chhod do. Jagah 2 aakhri hai. Loss 1 jagah par 1.386 hai, 3 par 0.462 nahi.

**Kyun ye example?** Isme jagah ke teeno haal ek hi row mein dikhte hain.

### Brute force

Har chitthi par chalo aur har asli agle shabd ka term jodo. Kaam utna hi hai jitna tez tareeke mein, par plain Python kaafi dheema hai.

### Optimal

Scores se aakhri jagah aur ids se pehla shabd kaat do: ab barabar position wale ek doosre ke hain. Exponential se pehle har row ka sabse bada score ghatao, taaki sabse badi power 1 rahe aur sum kabhi 0 na ho. Phir log p ke liye division nahi chahiye. Filler ke terms zero karo, baaki jodo, unki ginti se divide karo, aur koi na ho to 0 return karo.

## Code likho

Input padho, `next_word_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B T V) hai aur extra space O(B T V) hai.

Aam galti: Filler ko sum se hatana par divide phir bhi saari jagahon se karna. Tab chitthi chhoti hote hi loss girta hai.

**Loss par bharosa karne se pehle poocho ki har jagah ko pehle se kya pata hai.**
