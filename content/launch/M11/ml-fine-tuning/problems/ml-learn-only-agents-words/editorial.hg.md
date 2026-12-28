## Samasya

**Aisa loss theek karo jo sirf agent ke words gine, aur har word ko padhe jaane se pehle ke andaaze se parkhe.**

```text
Input               Output
1                   5.013385902
1 3 3
2 0 1
0 1 1
0.000 0.000 5.000
5.000 0.000 0.000
0.000 5.000 0.000
```

Model abhi padhe hue word ko 5 aur baaki ko 0 deta hai. Asli agle word ka score hamesha 0 hai, isliye dono agent words ka loss 5.013386 hai.

## Samasya samjho

- Jagah `t` ke scores jagah `t + 1` ke word ke baare mein hain.
- `by_agent` us word ke baare mein hai jiska andaaza lagta hai, us jagah ke baare mein nahi jahan andaaza banta hai.
- Mean agent ke words par hai, chahe wo batch mein kahin bhi hon.

> **Note:** Is galti par koi error message nahi aata. Loss to bahut achha dikhta hai, aur galti sirf train hue model ke jawabon mein dikhti hai.

## Hal tak pahuncho

### Example 1: chaar words

Words a b c d, agent ne c aur d bole. b ke baad ka andaaza c se parkha jaata hai, aur c ke baad ka d se. Probabilities 0.5 aur 0.25 hon to loss 0.693 aur 1.386 hain, aur unka mean 1.040 hai.

**Kyun ye example?** b customer ka word hai, phir bhi uske baad ka andaaza gina jaata hai, isliye mask ko words ke saath khisakna padta hai.

### Brute force

Word dar word chalo, pichhli jagah ka softmax nikaalo aur loss jodo. Ye sahi hai aur jaanchna aasaan hai, par asli batches ke liye Python mein dheema hai.

### Optimal

Saari jagah ka log-softmax ek saath lo, aur pehle sabse bada score ghatao taaki `exp` overflow na ho. Scores ki aakhri jagah aur words aur mask ki pehli jagah hata do. Har word ki log-probability uthao, mask se multiply karo, jodo aur mask ke sum se divide karo. Sum 0 ho to 0 return karo.

## Code likho

Input padho, `agent_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B T V) hai aur extra space O(B T V) hai.

Aam galti: Words ko khiskana par mask ko nahi. Tab customer ka jawab seekha jaata hai aur agent ka pehla word chhoot jaata hai.

**Scores ek word aage dekhte hain, aur mask usi word ke saath chalta hai jise wo dekhte hain.**
