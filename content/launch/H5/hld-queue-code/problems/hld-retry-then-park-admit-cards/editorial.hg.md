## Samasya

**Agla card chuno, har card ke retries ke beech faasla rakho, aur jinse ummeed nahi unhe alag rakho.**

```text
Input      Output
14         try a
2 3 3      try b
add 0 a    try -
take 0     try a
busy 1     try -
add 2 b    try a
take 2     parked a
take 2
ok 3
take 3
busy 4
take 6
take 7
busy 9
parked 9
```

`a` 1, 4 aur 9 par fail hota hai. Pehla intezaar 2 hai, agla 4 hota par cap use 3 kar deta hai. Teesri failure `tries` ko poora kar deti hai, isliye `a` park hota hai aur use koi phir try nahi karta.

## Samasya samjho

- Jab ek card intezaar karta hai, doosre cards aage jaate hain. Ek busy mailbox poori line nahi rokta.
- Intezaar badhta jaata hai, isliye server jitni der bimaar rahe, use utni kam calls milti hain.
- `busy` samay ke saath theek ho sakta hai; `wrong` kabhi nahi. Dono ko alag jawab chahiye.

> **Note:** Intezaar result ke samay se shuru hota hai, try ke samay ya pehli failure ke samay se nahi.

## Hal tak pahuncho

### Example 1: ek card jise 4 tries milte hain

`first` 5, `cap` 12, `tries` 4 lo. Card 0 par fail hota hai, isliye 5 par ready hai. 6 par fail: intezaar 10, ready 16 par. 16 par fail: intezaar 20 hota, cap use 12 karta hai, ready 28 par. 30 par fail: ye failure 4 hai, aur card park ho jaata hai.

**Kyun ye example?** Isse dikhta hai ki 4 tries ke beech sirf 3 intezaar hote hain, aur galat ginti yahin se shuru hoti hai.

### Brute force

Waiting cards ko list me rakho aur har take par poori list dekho. 2000 cards par ek naam ke liye 2000 baar dekhna padta hai.

### Optimal

Ek heap rakho jo pehle ready time se, phir judne ke number se order hota hai. Naye cards, fail hue cards aur laut kar aaye cards sab ek hi method se judte hain, isliye barabari ka niyam sab par chalta hai. Ek dictionary har card ki failures rakhti hai, aur ek seedhi list parked cards ko kram me.

## Code likho

Ek `Retrier` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log n) per call hai aur extra space O(n) hai.

Aam galti: Har failure ko ek jaisa maanna. Tab wrong address mail server ko `tries` baar bekaar me call karta hai, aur office ko galti ka pata saare intezaar poore hone ke baad chalta hai.

**Jo samay se theek ho use retry karo, jo na ho use park karo, aur insaan ke liye wapsi ka raasta hamesha rakho.**
