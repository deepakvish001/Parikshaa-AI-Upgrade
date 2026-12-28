## Samasya

**Stiffness ki range ke liye wo do knobs dhoondho jinse lambe samay mein miss sabse tez ghate, phir promise aur real steps compare karo.**

```text
Input             Output
1                 0.250000000 0.250000000 3 6
2 1.000 9.000 8
1.000 9.000
1.00 1.00
```

Stiffness 1 se 9 ke liye dono knobs 0.25 hain aur factor 0.5, isliye promise 3 steps ka hai, par chalane mein 6 lagte hain.

## Samasya samjho

- Knobs sirf `flat` aur `steep` se tay hote hain; `stiff` sirf steps chalane mein kaam aata hai.
- Promise lambe samay ki baat hai, isliye real count aksar bada aur kabhi chhota hota hai.
- Pehle step ke paas dohrane ko koi purana move nahi hai.

> **Note:** Steps ki ginti steep / flat ke square root ke saath badhti hai, jabki doosre knob ke bina wo seedhe steep / flat ke saath badhti hai.

## Hal tak pahuncho

### Example 1: 1 se 4 tak ki range

Roots 1 aur 2 hain. Isliye a = 4 / 9 aur factor (2 - 1) / (2 + 1) = 1/3, yaani b = 1/9. Shrink 20 ke liye 1/3 ki power 2 matlab 0.111, abhi 0.05 se upar, aur power 3 matlab 0.037. Promise 3 hai.

**Kyun ye example?** Numbers itne chhote hain ki dekh sakte ho ki dono kinaare do barabar solutions wali quadratic dete hain: 2/3 ka square 4/9 = 4b.

### Brute force

Knobs ki bahut si jodiyan try karo, ya dono ranges ko dheere dheere chhota karo, aur har baar bura kinaara naapo. Har case mein hazaaron trials lagte hain, aur 40,000 directions par saade loops bhi dheeme hain.

### Optimal

$z^k$ jaise miss ke liye $z^2 - (1 + b - ah) z + b = 0$ chahiye. Do solutions ka product $b$ hai, isliye dheema wala kam se kam $\sqrt{b}$ hai, aur barabar tabhi jab $(1 - \sqrt{b})^2 \le ah \le (1 + \sqrt{b})^2$. Sabse chhota $b$ jisme poori range aa jaaye dono kinaaron ko chhoota hai, aur isse dono knobs tay ho jaate hain. Phir saari directions ko ek array ki tarah chalao.

## Code likho

Input padho, `set_knobs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k d) hai aur extra space O(d) hai.

Aam galti: Promise ko b se ginna, uske square root se nahi. Miss ek step mein $\sqrt{b}$ se ghatta hai.

**Range ke dono kinaare limit ko bas chhoo lein, to dono knobs mil jaate hain.**
