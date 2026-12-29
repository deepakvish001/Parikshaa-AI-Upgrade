## Samasya

**Order tabhi save karo jab website jawab sun paayegi, aur baakiyon ka koi nishaan mat chhodo.**

```text
Input
1
{"usual": 6, "most": 30, "save": 1, "back": 1, "requests": [{"id": 100, "at": 0, "until": 10, "paper": [2, "yes"], "press": [3, "yes"]}]}

Output
{"late": [], "left": [], "refused": [], "saved": [[100, 7]]}
```

Dono holds mein 5 second lagte hain, save mein 1 aur wapsi mein 1. Jawab 10 mein se 7 par pahunchta hai.

## Samasya samjho

- Call ki limit us ki hai jo ruka hai, us system ki nahi jisse poochha ja raha hai.
- `until - back - save` wo aakhri second hai jab save shuru ho sakta hai. Dono holds tab tak ho jaane chahiye.
- Timeout matlab na nahi. Saamne wale ne apna kaam kiya ho sakta hai, sirf uska jawab kho gaya.
- Turant mana karna bhi seva hai: customer ko abhi pata chalta hai, aur agli request abhi taazi hai.

> **Note:** Refuse hue customer ko pehle jaisa hi shabd "failed" dikhta hai. Fark ye hai ki ab wo sach hai.

## Hal tak pahuncho

### Example 1: ek request jiska `until` 20, `save` 2, `back` 1 hai, aur jo second 9 par li gayi

Save zyada se zyada 17 par shuru ho sakta hai. Kaagaz ko 8 second milte hain aur wo 3 ke baad, 12 par, haan kehta hai. Press ko 5 milte hain. Wo 17 tak kuch nahi kehta: timeout. Press undo, kaagaz undo, 17 par refuse.

**Kyun ye example?** Doosri limit 5 hai, 8 nahi, kyunki pehla hold 3 le chuka hai.

### Brute force

Sabko 30 second do aur jo wapas aaye save karo. Har dheemi shaam ek customer ko do teen orders bana deti hai, aur peeche ki line badhti hai jab tak usme har request website ke sabr se purani na ho.

### Optimal

Har request ke liye save ka aakhri second nikaalo. `usual` se kam bacha ho to refuse karo. Har hold se pehle `most` aur us second tak bache time mein se chhota lo, ghadi abhi jo kehti hai us se. Har wo hold note karo jo hua ya ho sakta hai. Do haan ke baad save karo, warna note kiye hue undo karo aur refuse karo.

## Code likho

Input padho, `serve` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) per case, at most two questions for each request hai aur extra space O(1) hai.

Aam galti: Chhoti pakki limits, jaise har ek ko 5 second. Surakshit lagta hai, par jo request line mein 6 second ruk chuki hai uske paas kul 4 hi hain.

**Pehle poochho ki bulane wala kitni der aur sunega, aur usse ek second zyada mat lo.**
