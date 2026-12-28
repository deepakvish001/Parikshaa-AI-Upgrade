## Samasya

**Poore text par model ka har shabd ka average surprise nikaalo, bits mein, aur perplexity ke roop mein.**

```text
Input           Output
1               1.200000 2.297397
2 2
0.1 0.5 0.4
0.25 0.25 0.5
0.5 0.25 0.25
2 0 1
1 1
```

Paanch probabilities lagti hain, teen pehle message mein aur do doosre mein. Unke bits ka sum 6 hai, aur 6 / 5 = 1.2. Do messages ka mean 1.25 hota, jo galat hai.

## Samasya samjho

- Message ka ant bhi model ka ek andaaza hai, isliye wo gina jaata hai.
- Start model ko diya hua hai, isliye wo andaaza nahi.
- Perplexity 8 ka matlab: 8 shabdon mein barabar chunaav jitna unsure.

> **Note:** Starter mein teen galtiyan hain: end mark nahi, product, aur messages ka mean.

## Hal tak pahuncho

### Example 1: do messages

Message A mein 0.5, 0.25, 0.5 lagte hain aur message B mein 0.125. Bits 1, 2, 1 aur 3 hain, milakar 7. Probabilities 4 hain, isliye $H = 1.75$ aur perplexity lagbhag 3.36 hai.

**Kyun ye example?** Messages ki lambai alag hai, isliye galat mean, lagbhag 2.17, saaf dikh jaata hai.

### Brute force

Har message par chalo aur ek ek log jodo. Ye pehle se sahi hai; Python mein loop bas dheema hai.

### Optimal

Har message se pehle start ki id aur har message ke baad end ki id daalo. Do arrays har li gayi probability ki row aur column dete hain, isliye ek hi lookup mein sab mil jaati hain. Koi ek bhi 0 ho to jawab infinity hai. Nahi to logs jodo aur unki ginti se divide karo.

## Code likho

Input padho, `chat_surprise` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(words + n) hai aur extra space O(words + n) hai.

Aam galti: Pehle guna karna. 0.1 ke lagbhag 330 factors float ko 0 bana dete hain, aur achhe model ka result bhi `inf` aata hai.

**Poore text par logs jodo aur ek hi baar divide karo.**
