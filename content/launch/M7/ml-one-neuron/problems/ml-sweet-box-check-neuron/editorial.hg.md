## Samasya

**Mark kiye hue dibbon par ek neuron train karo aur naye dibbon ke liye batao ki achhe hain ya nahi, kam se kam 90 percent sahi.**

```text
Input        Output
1            0 1
6 1 2
480.0000 0
485.0000 0
490.0000 0
510.0000 1
515.0000 1
520.0000 1
470.0000
530.0000
```

Marks 490 aur 510 grams ke beech badalte hain, isliye border 500 ke paas hai. Naye dibbe dono taraf us se door hain.

## Samasya samjho

- Marks mein galtiyan hain, isliye har jaanche dibbe ko fit karne ki koshish mat karo.
- Naye dibbon ke average jaanche hue dibbon se alag ho sakte hain.
- Ek hi number wala column kisi kaam ka nahi, par program ko todna nahi chahiye.

> **Note:** 90 hi kyun? Aam mix wale tests par hamesha zyada aane wala mark dena 71 se 80 percent sahi hota hai aur raw columns par training 42 se 76. Scale kiya hua neuron 99 ya usse zyada paata hai.

## Hal tak pahuncho

### Example 1: grams aur cheeni

Ek column ka mean 12000 aur failaav 900 hai, doosre ka mean 0.3 aur failaav 0.05. Dibba (12900, 0.2) ban jaata hai (1, -2). Ab dono numbers ka size ek jaisa hai, isliye ek learning rate dono weights par jachta hai.

**Kyun ye example?** Isse dikhta hai ki scaling ke baad chhota column bhi bade jitni zor se bolta hai.

### Brute force

Wahi training rows aur columns ke loops ke saath. 10,000 dibbon aur saikdon steps par ye karodon dheeme Python steps hain.

### Optimal

Har column ka mean aur failaav jaanche hue dibbon se lo aur dono tables ko unhi se scale karo. Zero weights se shuru karke dohrao: sigmoid se p, error p minus y, phir weights aur bias ka ek step. Poore arrays par kuch sau steps ek second se bhi bahut kam lete hain.

## Code likho

Input padho, `check_boxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps * n * d) hai aur extra space O(n * d) hai.

Aam galti: Naye dibbon ko unke apne mean se scale karna. Agar zyada naye dibbe kharab hon, to ye unhe beech mein le aata hai aur aadhe achhe dikhte hain.

**Training rows se seekhi cheezon mein unka mean aur failaav bhi hai; use naye rows tak bina badle le jao.**
