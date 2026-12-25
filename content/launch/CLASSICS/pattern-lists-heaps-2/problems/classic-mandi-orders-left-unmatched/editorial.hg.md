## Samasya

**Saare orders desk se guzaaro aur jo kilo kabhi nahi bike unhe jodo.**

```text
Input     Output
4         8
B 40 10
S 45 6
S 35 4
B 50 8
```

Pehle do orders sauda nahi kar sakte, kyunki 45, 40 se zyada hai. Teesra turant 4 kilo bechta hai. Chautha 6 kilo khareedta hai aur 2 aur ka intezaar karta hai. Buyers ke 6 aur 2 bachte hain.

## Samasya samjho

- Daam tab milta hai jab seller buyer ke daam se zyada na maange.
- Naya order kai intezaar wale orders se ek ke baad ek sauda kar sakta hai.
- Jawab dono taraf ke intezaar wale kilo ginta hai.

> **Note:** Total 4·10^13 tak ja sakta hai, to 64-bit number chahiye.

## Hal tak pahuncho

### Example 1: daam matter karta hai, aane ka samay nahi

Pehle 50 par, phir 100 par buys lo, har ek 4 kilo ka. 10 par ek sell 100 wale buyer ko leta hai. Baad me 70 par aaye sell ko sirf 50 wala buyer milta hai, to wo sauda nahi kar sakta, aur 8 kilo intezaar karte hain.

**Kyun ye example?** Purane buyer ko pehle match karte to doosra sell bhi sauda kar leta, aur jawab badal jaata.

### Brute force

Intezaar wale orders ki list rakho aur har baar poori list me sabse achha daam dhoondo. Cost karib n ka square steps hai, jo tab bahut slow hai jab der tak kuch match na ho.

### Optimal

Matlab sirf doosri taraf ke sabse achhe daam se hai. Intezaar wale sells min-heap me aur buys max-heap me rakho. Jab tak naye order ke paas kilo hain aur doosre heap ka top fit hota hai, chhoti matra ka sauda karo aur khaali order hatao. Bacha hua apne heap me daalo. Har order zyada se zyada ek baar andar aur bahar jaata hai, to kaam O(n log n) hai.

## Code likho

Input padho, `unmatchedKilos` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mandi-orders-left-unma-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ek match ke baad ruk jaana, ya kilo ko 32-bit integer me jodna.

**Jab sabse achhi intezaar wali cheez baar baar chahiye aur cheezein aati rehti hain, to heap use karo.**
