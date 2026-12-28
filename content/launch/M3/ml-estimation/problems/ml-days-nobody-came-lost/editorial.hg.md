## Samasya

**Khaali dinon ke bina wale register se sabse likely Poisson rate, uska standard error aur khaali din ka chance nikalo.**

```text
Input     Output
2         1.593624260 0.844412175 0.203187870
3         0.000000000 0.000000000 1.000000000
1 2 3
4
1 1 1 1
```

Likha hua average 2 hai, par lagbhag paanch mein se ek din khaali tha aur gum gaya, isliye saare dinon ka rate sirf 1.5936 hai.

## Samasya samjho

- Gum hue dinon ki ginti pata nahi hai aur chahiye bhi nahi.
- Sabse achha rate hamesha register ke average se chhota hota hai.
- Standard error poore register ke L ke second derivative se aata hai, ek din ke nahi.

> **Note:** Ise zero-truncated Poisson model kehte hain. Yahi soch har us list par chalti hai jo kuch na hone wale cases chhod deti hai.

## Hal tak pahuncho

### Example 1: ek shaant clinic

Counts 1 aur 2, average 1.5. Rate 1 lo: 1 / (1 - 0.3679) = 1.582, zyada. Rate 0.8: 0.8 / 0.5507 = 1.453, kam. Rate 0.874: 0.874 / 0.5827 = 1.500. Yaani lagbhag 42 percent din khaali the.

**Kyun ye example?** Rate average 1.5 se bahut neeche hai, isse dikhta hai ki gum hue din kitna farq daalte hain.

### Brute force

Kai rates ke liye L nikalo aur sabse achha rakho. Chhe decimals ke liye grid mein millions points chahiye, aur uski chaudai bhi andaza hai.

### Optimal

Ek din ka `L` `mean · log(rate) - rate - log(1 - e^(-rate))` plus constant hai. Zero slope se `rate / (1 - e^(-rate)) = mean` milta hai. Baayan side 1 se badhta hai, isliye 0 se `mean` tak ka interval aadha karte jao. Ek din ka mudaav `mean / rate² - e^(-rate) / (1 - e^(-rate))²` hai; `n` se guna karke uske root ka ulta standard error hai. `expm1` chhote rates ko exact rakhta hai.

## Code likho

Input padho, `rate_from_open_days` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: Rate ko usi mein ginti ke kuch baar daalna. Lagbhag saare counts 1 hon to har round mein lagbhag kuch nahi milta.

**Model fit karne se pehle poocho ki row data mein aayi kaise.**
