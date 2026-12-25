## Samasya

**Saare levers zero se shuru karke har shot position par kram se pahunchne ke clicks jodo.**

```text
Input   Output
2 2     6
5 -10
```

Pehla shot 5 levers 0 aur 2 ko 1 par laata hai, yaani 2 clicks. Doosre shot -10 ko levers 1 aur 3 chahiye, to chaar levers ek-ek baar ghumte hain. Jawab 6 hai.

## Samasya samjho

- `b` batata hai ki lever `0` se `b - 1` tak jaata hai, aur har agle lever ka sign ulta hota hai.
- `x` shots ka kram hai, isliye purani setting matter karti hai.
- Jo lever kisi setting me use nahi hota, wo 0 maana jaata hai.

> **Note:** Sign kahin alag se store nahi hota. Negative positions negative powers se apne aap ban jaati hain.

## Hal tak pahuncho

### Example 1: 6 se -2 par jaana

b = 3 lo. 6 ke liye levers 0, 1, 1 hain (value -3 + 9). -2 ke liye levers 1, 1, 0 hain (value 1 - 3). Lever 0, 1 click ghumta hai, lever 1 nahi hilta, lever 2 bhi 1 click ghumta hai. Total 2 clicks.

**Kyun ye example?** Doosri setting pehli se chhoti hai, isliye upar wala lever phir bhi wapas ghumana padta hai.

### Brute force

Ek lever ki har setting try karo, phir do ki, aur aage, aur yaad rakho kaunsi setting kaunsi position deti hai. 10^12 ke paas ki position ke liye lagbhag 10^12 settings hain, bahut zyada.

### Optimal

Lever 0 ke upar ke saare levers b ke multiple dete hain. Isliye lever 0 ko x modulo b hona hi hai, 0 se b - 1 ke beech. Koi aur choice nahi, yahi proof hai ki setting unique hai. Use hatao aur -b se divide karo: baaki levers is chhote number ke liye wahi problem solve karte hain. Har step me number ka size lagbhag b guna chhota hota hai, to b = 2 me bhi lagbhag 40 levers kaafi hain. Purani setting array me rakho aur lever dar lever absolute difference jodo.

## Code likho

Input padho, `totalClicks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-crane-levers-between-sho-run]]

Time complexity O(n · log |x|) hai aur extra space O(log |x|) hai.

Aam galti: Negative numbers par language ka seedha remainder use karna. C++, Java aur JavaScript me wo negative ho sakta hai, isliye b jodo aur phir se remainder lo.

**Negative base me pehle non-negative remainder lo, tabhi negative base se divide karo.**
