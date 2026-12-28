## Samasya

**Ek batch se har unit ka scale aur shift set karo, phir dekho ki doosra batch unke saath kya deta hai.**

```text
Input   Output
1       0.50000000
2 1 2   -2.00000000
1 1 2   0.66666667 1.00000000
1       -1.00000000 0.00000000
3       2.50000000 2.50000000
5
2
3 0
```

Pehli layer 2 aur 6 deti hai. Scale 0.5 aur shift -2 unhe -1 aur 1 banate hain, mean 0 aur variance 1 ke saath. Doosri layer ko 0 aur 1 sunai dete hain, 2 aur 6 nahi.

## Samasya samjho

- Shift scale ke baad judta hai, isliye wo minus mean guna scale hai.
- Har unit ke apne do knobs hain.
- Fresh batch ke liye mean 0 aur variance 1 ki ummeed nahi hai.

> **Note:** Ye kaam training se pehle sirf ek baar hota hai. Uske baad knobs aam parameters hain jinhe training badal sakti hai.

## Hal tak pahuncho

### Example 1: ek unit, teen rows

Maano ek unit 1, 4 aur 7 deta hai. Mean 4 hai, variance (9 + 0 + 9) / 3 = 6, spread 2.4495. Scale 0.4082 hai aur shift -1.6330. Outputs -1.2247, 0 aur 1.2247 hain, aur agli layer ko 0, 0 aur 1.2247 sunai dete hain.

**Kyun ye example?** Max negative hissa kaat deta hai, isliye agli layer ko doosra mean milta hai aur use dobara naapna padta hai.

### Brute force

Har output rows aur units par loops se nikalo. 8,000 rows aur hazaaron weights ke saath ye karodon products hain.

### Optimal

Ek matrix batch ke liye aur ek fresh rows ke liye rakho. Har layer par dono ko weights se multiply karo. Mean aur spread rows ke along sirf batch se lo, seema se chhote spread ko 1 se badlo, aur do knobs nikalo. Unhe dono matrices par lagao, max lo, aur aage badho. Layers se ek hi baar guzarna kaafi hai, kyunki koi layer apne se pehli ko nahi badalti.

## Code likho

Input padho, `set_the_volume` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · weights) hai aur extra space O(n · units) hai.

Aam galti: Bina chhue network ki saari layers pehle hi naap lena. Layer 1 ke knobs badal dete hain ki layer 2 kya sunti hai, isliye wo numbers kisi kaam ke nahi.

**Ek layer set karo, use bajao, aur tabhi agli ko suno.**
