## Samasya

**Har neuron ke liye un dabbon ka hissa nikalo jin par uska sigmoid slope limit se kam hai, aur sabse bade hisse wala neuron batao.**

```text
Input                Output
1                    0.000000 0.750000 0.750000
4 3 0.100            1
0.000 5.000 -4.000
1.000 -6.000 0.500
-1.000 0.000 3.000
2.000 7.000 -8.000
```

Neuron 1 ke scores 5, −6 aur 7 ke slopes 0.0066, 0.0025 aur 0.0009 hain, sab 0.1 se kam. Score 0 ka slope 0.25 hai. Isliye hissa 3 / 4 hai.

## Samasya samjho

- Column ek neuron hai aur row ek dabba.
- Zero se bahut neeche ka score utna hi atka hai jitna bahut upar ka.
- Limit se kam ho to atka hai; barabar ho to nahi.

> **Note:** Slope zyada se zyada 0.25 hai, score 0 par. Score 5 tak wo 0.007 se kam ho jaata hai, lagbhag 40 guna chhota.

## Hal tak pahuncho

### Example 1: do dabbe, do neurons

Dabba 1 ke scores 0 aur 4 hain, dabba 2 ke −4 aur 4, limit 0.05. Slopes 0.25 aur 0.0177 hain, phir do baar 0.0177. Hisse 0.5 aur 1 hain, isliye neuron 1 sabse zyada atka hai.

**Kyun ye example?** Isme zero ke dono taraf ek atka hua score hai, aur do alag hisse hain.

### Brute force

Do loops, bahar neurons aur andar dabbe, ek counter ke saath. Isme `n · k` slopes bante hain, zyada se zyada 60,000.

### Optimal

Har kadam poori table par karo. Sigmoid aur slope ki shape `(n, k)` hi rehti hai, aur comparison `True` aur `False` deta hai. Rows par mean, `axis=0`, har neuron ka ek hissa chhodta hai. `np.argmax` pehla sabse bada deta hai, jaisa tie ka niyam chahta hai.

## Code likho

Input padho, `stuck_share` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · k) hai aur extra space O(n · k) hai.

Aam galti: Sirf 1 ke paas wale outputs dekhna. 0 ke paas ka output bhi utna hi sapaat hai, isliye aadhe atke dabbe chhoot jaate.

**Sapaat matlab atka hua, aur sigmoid dono siron par sapaat hai.**
