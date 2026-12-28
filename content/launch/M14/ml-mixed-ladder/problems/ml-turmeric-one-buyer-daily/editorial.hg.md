## Samasya

**Roz ek random kharidaar ko boriyan bech kar sabse achha expected paisa nikalo, aur pehle din ki bechne aur mana karne ke beech ki line.**

```text
Input       Output
2           22.666667 18.000000
3 1 2 2 5   8.000000 2.000000
30 10 20
2 2 1 1 3
4 8
```

Aakhri din rakhi hui bori sirf 3 ki hai, isliye har daam par bikri hoti hai aur din average 20 deta hai. Ek din pehle mana karna 18 ka hai, aur sirf 20 aur 30 usse upar hain.

## Samasya samjho

- Line do keematon ka farq hai, isliye wo list ke do daamon ke beech bhi ho sakti hai.
- Biki hui bori usi raat se apni fee bachati hai.
- Ek kharidaar ek hi bori leta hai, isliye baaki boriyan aage ke dinon ka intezaar karti hain.

> **Note:** Zyada din line ko upar le jaate hain, zyada boriyan neeche, aur zyada fee bhi neeche.

## Hal tak pahuncho

### Example 1: aakhri din ki bikri

Daam 4 aur 12, do boriyan, ek din, fee 1, mill 6. Mana karne par 2 · 6 - 2 = 10 bachta hai. Bechne par daam + 6 - 1. Line 10 - 5 = 5 hai. Daam 4 par mana, jo 10 deta hai, daam 12 par 17. Average 13.5 hai.

**Kyun ye example?** Yahan zero se upar ka daam bhi mana hota hai, jabki usse ek raat ki fee bachti.

### Brute force

Din ba din peeche chalo aur har bori ginti ke liye har daam dekho. 3000 din, 3000 boriyan aur 5000 daam par ye 45 billion steps hain.

### Optimal

Har bori ginti ke liye din ki keemat hai mana karne ki keemat plus daam ka line se upar wala hissa, average mein. Daam ek baar sort karo aur daayein se sum rakho. Ek search batata hai ki kitne daam line ke upar hain, aur sum unka total deta hai. NumPy saari bori gintiyan ek call mein dhoondh leta hai, isliye ek din mein bas kuch array steps lagte hain. Aakhri round, yaani day 1, ki line doosra jawab hai.

## Code likho

Input padho, `sell_or_wait` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k log k + sacks · days · log k) hai aur extra space O(sacks + k) hai.

Aam galti: Average daam ko line se milana. Kisaan pehle daam sunta hai, isliye average faisle ke baad lena hai, pehle nahi.

**Ek aur cheez ki keemat, na ki sabki, tay karti hai ki ek ko jaane dena hai ya nahi.**
