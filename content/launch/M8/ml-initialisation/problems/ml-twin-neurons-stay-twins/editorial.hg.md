## Samasya

**Copies se bani chaudi layer ko train karo aur batao ki ant mein usme kitne alag neurons hain, pehle aur aakhri loss ke saath.**

```text
Input          Output
1              1 1.00000000 0.28931795
1 1 2 0.50 1
1.00 1.00
1.00 0.00
1.00 0.00
```

Dono neurons ek jaise shuru hote hain aur dono w = 0 se w = 0.5 par jaate hain. Yaani ab bhi ek hi neuron do copies mein hai, aur loss 1 se girkar lagbhag 0.2893 ho jaata hai.

## Samasya samjho

- Dono gradients purane weights aur purane errors use karte hain.
- Output neurons ki poori ginti `H` se divide hota hai.
- Judwa hone ke liye bahar jaane wala weight bhi same chahiye, sirf andar aane wale nahi.

> **Note:** Random starting weights isi wajah se hote hain. Unka spread volume tay karta hai, aur unke farq neurons ko alag hone dete hain.

## Hal tak pahuncho

### Example 1: do judwa aur ek row

Do neurons, a = 1 aur w = 0, ek row x = 1, y = 3. Dono tanh(0) = 0 dete hain, isliye error -3 hai. Har ek ko a ke liye slope 0 aur w ke liye 2 / 2 · (-3) · 1 · 1 · 1 = -3 milta hai. Rate 0.2 par dono w = 0.6 par pahunchte hain. Wo ab bhi judwa hain.

**Kyun ye example?** Dono gradients ka har number same hai, isliye neurons ko koi alag nahi kar sakta.

### Brute force

Saare 20,000 neurons train karo. 50 rows aur 3,000 steps par ye tanh ke 3 billion calls hain.

### Optimal

Shuru mein barabar neurons ke group banao aur har group ka size rakho. Har group ka ek neuron train karo. Output mein wo utni baar ginta hai jitna bada uska group hai; uska apna step waisa hi rehta hai. Groups ki ginti kabhi nahi badalti.

## Code likho

Input padho, `train_twins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H log H + steps · N · K · D) for K different neurons hai aur extra space O(N · K + H · D) hai.

Aam galti: Har group ka ek neuron train karna aur sizes bhool jaana. Tab output pehle step se hi galat hota hai.

**Same shuruaat, same dhakka, same ant.**
