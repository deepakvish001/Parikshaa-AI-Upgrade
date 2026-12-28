## Samasya

**Bataya gaya activation har score par lagao, aur −1000 aur 1000 jaise door ke scores par bhi aam number do.**

```text
Input                      Output
3                          0.500000 0.880797 0.268941
sigmoid 3                  0.462117 -0.964028 1.000000
0.0000 2.0000 -1.0000      0.000000 0.000000 2.500000
tanh 3
0.5000 -2.0000 1000.0000
relu 3
-3.0000 0.0000 2.5000
```

2 ka sigmoid 1 / (1 + 0.135335) = 0.880797 hai. 1000 ka tanh har chhape decimal tak 1 hai, aur relu −3 ko 0 bana deta hai.

## Samasya samjho

- Wahi function har score par alag se lagta hai, isliye output ki shape input jaisi hi hai.
- 0 ka sigmoid 0.5 hai, par 0 ka tanh 0 hai.
- Score bada ho to sigmoid ya tanh ka output theek 0 ya 1 chhap sakta hai.

> **Note:** Zero ke paas ye dono curves khade hain, aur door jaakar lagbhag sapaat. Relu daayein taraf sapaat nahi hota.

## Hal tak pahuncho

### Example 1: teen scores haath se

Scores −1, 0 aur 1 lo. Relu 0, 0, 1 deta hai. Sigmoid 0.269, 0.5, 0.731 deta hai. Tanh −0.762, 0, 0.762 deta hai.

**Kyun ye example?** Score aur uska ulta santulan dikhate hain: dono sigmoid ka sum 1 hai, aur dono tanh ka sum 0.

### Brute force

Scores par loop chalao aur har ek ko alag dekho, zero se door ke liye khaas cases rakho. Sahi hai, dheema sirf Python loop ki wajah se.

### Optimal

Floats lagbhag 1.8 · 10^308 par khatam ho jaate hain, isliye 709.78 se upar kisi bhi number ka `exp` `inf` hai. `small = exp(-|z|)` kabhi 1 se upar nahi jaata. Usse sigmoid positive scores ke liye `1 / (1 + small)` hai aur negative ke liye `small / (1 + small)`. `np.tanh` andar yahi dhyaan rakhta hai.

## Code likho

Input padho, `bend` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Formula par bharosa kar lena kyunki wo kaagaz par sahi hai. `exp(z) / (1 + exp(z))` wahi sigmoid hai, par 1000 par wo `inf / inf` hai, yaani `nan`.

**Wo roop chuno jisme exponential sirf ghat sakta ho.**
