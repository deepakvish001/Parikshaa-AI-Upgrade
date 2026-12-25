## Samasya

**Prime modulo ek quadratic wapas nikaalo jise diye gaye zyadatar points follow karte hain.**

```text
Input   Output
5       2 3 5
9 100
1 10
2 19
3 32
4 49
```

2x² + 3x + 5, positions 1 se 4 par 10, 19, 32 aur 49 deta hai. 9 par 194 deta hai, 100 nahi. Paanch me se chaar tiles follow karti hain, jo kaafi hai.

## Samasya samjho

- Positions alag hain, to teen tiles se hamesha theek ek rule banta hai.
- Sahi rule kam se kam floor(n/2)+2 tiles par fit hota hai.
- Do alag rules zyada se zyada 2 positions par milte hain, isliye itni tiles par sirf ek rule fit ho sakta hai.

> **Note:** Galat tiles jaan-boojhkar rakhi ho sakti hain, list ke shuru me ya doosre rule par.

## Hal tak pahuncho

### Example 1: ek decoy

7 tiles lo: paanch y = x follow karti hain, do y = x + 100. Zaroorat floor(7/2)+2 = 5 hai. Ek decoy wala triple aisa curve deta hai jo lagbhag teen tiles par fit hota hai, to reject. Teen sahi tiles se y = x milta hai, jo paanch par fit hai, to accept.

**Kyun ye example?** Isse dikhta hai ki faisla triple se nahi, ginti se hota hai.

### Brute force

Tiles ka har triple try karo aur sehmat tiles gino. Ye n^3 triples guna n tiles hai.

### Optimal

Quadratic teen points se tay ho jaata hai. Teen tiles random chuno, divided differences aur modular inverse se rule banao, aur gino ki kitni tiles par fit hai. Kam se kam floor(n/2)+2 fit hon to wahi jawab hai, kyunki doosra rule sirf do positions share kar sakta hai. Aadhi se zyada tiles sahi hain, to teen random tiles ke teeno sahi hone ka chance lagbhag 1/8 hai. Lagbhag 8 tries lagti hain, har ek me ek pass.

## Code likho

Input padho, `findRule` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hidden-curve-behind-mostly-rig-run]]

Time complexity O(n) expected hai aur extra space O(n) hai.

Aam galti: koi fixed group lena, jaise pehli teen tiles. Input kisi bhi fixed choice ko galat bana sakta hai.

**Jab zyadatar data sahi ho, to chhota random sample aksar poora sahi hota hai.**
