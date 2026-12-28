## Samasya

**Centre kiye hue data wale fit ko theek karo, taaki base kiraya aur naye kamron ke kiraye sahi hon.**

```text
Input   Output
1       30.000000000 2.000000000
3 1 1   110.000000000
10 50
20 70
30 90
40
```

Weight 2 sahi hai. Jaane hue kamron ke average 20 aur 70 hain, isliye base 70 - 2 · 20 = 30 hai aur 40 wala kamra 30 + 80 = 110 ka hai.

## Samasya samjho

- Centre karne se kamron ka jhund khisakta hai, uski dhalaan nahi badalti, isliye weights theek hain.
- Base ishaara 0 par kiraya hai, average kamre se bahut door.
- Ek naye kamre ka ek hi kiraya hona chahiye, uske saath kisi ke baare mein bhi poocha jaaye.

> **Note:** Ye galti achhe se chhupti hai. Naye kamron ke average jaane hue kamron jaise hon to toote andaze bhi sahi aate hain.

## Hal tak pahuncho

### Example 1: do kamre aur ek mehmaan

Jaane hue kamre 10 aur 30, kiraye 40 aur 100: average 20 aur 70, weight 3. Base 70 - 3 · 20 = 10 hai. 25 wala naya kamra 10 + 75 = 85 ka hai. Jaane hue average se naapo to bhi wahi: 70 + 3 · 5 = 85.

**Kyun ye example?** Dono sahi tareeke dikhte hain aur ek hi jawab dete hain.

### Brute force

Centre mat karo. Base ko ek aur unknown maan kar bada system solve karo. Jawab wahi aata hai, isliye repair ki jaanch ho jaati hai.

### Optimal

kiraya = average kiraya + weights · (ishaare - jaane hue average) mein bracket kholo. Jis hisse mein ishaare nahi, wo base hai. Phir naye kamron ke asli ishaare lagao.

## Code likho

Input padho, `centred_fit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d^2 + d^3) hai aur extra space O(n d) hai.

Aam galti: Base theek karna aur naye kamron ko centre bhi karna. Tab average do baar ghat jaate hain.

**Average model ka hissa hain: unhe ek baar jaane hue kamron se seekho aur sambhal kar rakho.**
